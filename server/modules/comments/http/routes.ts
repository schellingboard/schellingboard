import { createRoute, z } from "@hono/zod-openapi";
import {
  commentCreateSchema,
  commentEditSchema,
  commentListSchema,
  commentViewSchema,
  myCommentsSchema,
} from "@schellingboard/contracts/comment";
import { pageQuerySchema } from "@schellingboard/contracts/cursor-page";

import { idempotencyHeaders } from "@/server/http/idempotency";
import { pageOf } from "@/server/http/pagination";
import { problem, problemDefault } from "@/server/http/problem";
import {
  type App,
  body,
  idParam,
  json,
  noContent,
} from "@/server/http/route-parts";

import type { CommentUseCases } from "../application/use-cases";
import type { CommentSubjectKind } from "../ports";
import { toCommentView } from "./view";

const SUBJECTS = [
  ["proposal", "/proposals/{id}/comments"],
  ["session", "/sessions/{id}/comments"],
  ["profile", "/events/{slug}/people/{id}/comments"],
] as const satisfies [CommentSubjectKind, string][];

const profileParams = z.object({
  slug: z.string().min(1),
  id: z.string().min(1),
});

function subjectRoutes(kind: CommentSubjectKind, path: string) {
  const subject = kind === "profile" ? "member's profile in the event" : kind;
  const params = kind === "profile" ? profileParams : idParam;
  return {
    list: createRoute({
      method: "get",
      path,
      tags: ["comments"],
      description: `The ${subject}'s comments and replies, oldest first; \`parentId\` places a reply in its thread.`,
      request: { params, query: pageQuerySchema },
      responses: {
        200: json(commentListSchema, `The ${subject}'s comments`),
        ...problemDefault,
      },
    }),
    create: createRoute({
      method: "post",
      path,
      tags: ["comments"],
      description: `Comments on a ${subject} as the acting guest; its hosts or owner and earlier commenters are notified.`,
      request: {
        headers: idempotencyHeaders,
        params,
        body: body(commentCreateSchema),
      },
      responses: {
        201: json(commentViewSchema, "The new comment"),
        ...problemDefault,
      },
    }),
  };
}

const listMine = createRoute({
  method: "get",
  path: "/me/comments",
  tags: ["comments"],
  description:
    "Every comment and reply the acting guest wrote that is still there, newest first, with where it was written.",
  responses: {
    200: json(myCommentsSchema, "The caller's comments"),
    ...problemDefault,
  },
});

const editComment = createRoute({
  method: "put",
  path: "/comments/{id}",
  tags: ["comments"],
  description: "Replaces the body of the acting guest's own comment.",
  request: {
    headers: idempotencyHeaders,
    params: idParam,
    body: body(commentEditSchema),
  },
  responses: {
    200: json(commentViewSchema, "The edited comment"),
    ...problemDefault,
  },
});

const deleteComment = createRoute({
  method: "delete",
  path: "/comments/{id}",
  tags: ["comments"],
  description:
    "Deletes a comment as its author, the owner of what it is on (a profile's person, a session's or proposal's hosts) or an admin; one with replies stays as a placeholder.",
  request: { headers: idempotencyHeaders, params: idParam },
  responses: { 204: noContent("Deleted"), ...problemDefault },
});

const likeComment = createRoute({
  method: "put",
  path: "/comments/{id}/like",
  tags: ["comments"],
  description: "Likes a comment as the acting guest.",
  request: { headers: idempotencyHeaders, params: idParam },
  responses: { 204: noContent("Liked"), ...problemDefault },
});

const unlikeComment = createRoute({
  method: "delete",
  path: "/comments/{id}/like",
  tags: ["comments"],
  description: "Takes back the acting guest's like.",
  request: { headers: idempotencyHeaders, params: idParam },
  responses: { 204: noContent("No longer liked"), ...problemDefault },
});

export function addCommentRoutes(app: App, comments: () => CommentUseCases) {
  for (const [kind, path] of SUBJECTS) {
    const routes = subjectRoutes(kind, path);

    const subjectOf = (param: { id: string; slug?: string }) => ({
      kind,
      id: param.id,
      eventSlug: param.slug,
    });

    app.openapi(routes.list, async (c) => {
      const { id } = c.req.valid("param");
      const subject = subjectOf(c.req.valid("param"));
      const result = await comments().listComments(c.var.actor, subject);
      if (!result.ok) return problem(result.error);
      const page = pageOf(
        result.value,
        c.req.valid("query"),
        `${kind}Comments:${subject.eventSlug ?? ""}:${id}`,
        (comment) => [comment.createdTime.toISOString(), comment.id]
      );
      if (!page.ok) return problem(page.error);
      const canDelete = await comments().removableBy(c.var.actor, subject);
      return c.json(
        {
          ...page.value,
          items: page.value.items.map((item) =>
            toCommentView(item, canDelete(item))
          ),
        },
        200
      );
    });

    app.openapi(routes.create, async (c) => {
      const result = await comments().createComment(
        c.var.actor,
        {
          ...c.req.valid("json"),
          subject: subjectOf(c.req.valid("param")),
        },
        c.var.now
      );
      if (!result.ok) return problem(result.error);
      return c.json(toCommentView(result.value, true), 201);
    });
  }

  app.openapi(listMine, async (c) => {
    const result = await comments().listMyComments(c.var.actor);
    if (!result.ok) return problem(result.error);
    return c.json(
      {
        items: result.value.map((item) => ({
          id: item.id,
          kind: item.kind,
          subjectTitle: item.subjectTitle,
          subjectId: item.subjectId,
          event: item.event,
          body: item.body,
          createdTime: item.createdTime.toISOString(),
          replyCount: item.replyCount,
          likeCount: item.likeCount,
        })),
      },
      200
    );
  });

  app.openapi(editComment, async (c) => {
    const result = await comments().editComment(
      c.var.actor,
      { ...c.req.valid("json"), commentId: c.req.valid("param").id },
      c.var.now
    );
    if (!result.ok) return problem(result.error);
    return c.json(toCommentView(result.value, true), 200);
  });

  app.openapi(deleteComment, async (c) => {
    const result = await comments().deleteComment(c.var.actor, {
      commentId: c.req.valid("param").id,
    });
    if (!result.ok) return problem(result.error);
    return c.body(null, 204);
  });

  for (const [route, liked] of [
    [likeComment, true],
    [unlikeComment, false],
  ] as const) {
    app.openapi(route, async (c) => {
      const result = await comments().setCommentLike(
        c.var.actor,
        { commentId: c.req.valid("param").id, liked },
        c.var.now
      );
      if (!result.ok) return problem(result.error);
      return c.body(null, 204);
    });
  }
}
