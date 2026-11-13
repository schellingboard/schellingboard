import type {
  AuthoredComment,
  Comment,
  CommentLiker,
} from "@schellingboard/domain/comment";
import { and, asc, eq, inArray, type SQL, sql } from "drizzle-orm";
import type { BetterSQLite3Database } from "drizzle-orm/better-sqlite3";
import type { AnySQLiteColumn, SQLiteTable } from "drizzle-orm/sqlite-core";
import { nanoid } from "nanoid";

import * as schema from "../../schema";
import type {
  CommentsRepository,
  SubjectCommentsRepository,
} from "../interfaces";

type DB = BetterSQLite3Database<typeof schema>;

type CommentRow = {
  id: string;
  parentId: string | null;
  body: string;
  deleted: boolean;
  createdTime: string;
  editedTime: string | null;
  authorId: string | null;
  authorName: string | null;
};

const commentColumns = {
  id: schema.comments.id,
  parentId: schema.comments.parentId,
  body: schema.comments.body,
  deleted: schema.comments.deleted,
  createdTime: schema.comments.createdTime,
  editedTime: schema.comments.editedTime,
  authorId: schema.guests.id,
  authorName: schema.guests.name,
};

type CommentCreateData = {
  authorId: string;
  parentId?: string;
  body: string;
  createdTime: Date;
};

// ── Shared helpers ────────────────────────────────────────────────────────────

function selectLikes(
  db: DB,
  commentIds: string[]
): Map<string, CommentLiker[]> {
  const byComment = new Map<string, CommentLiker[]>();
  if (commentIds.length === 0) {
    return byComment;
  }
  const rows = db
    .select({
      commentId: schema.commentLikes.commentId,
      id: schema.guests.id,
      name: schema.guests.name,
      avatarUrl: schema.guests.avatarUrl,
    })
    .from(schema.commentLikes)
    .innerJoin(schema.guests, eq(schema.commentLikes.guestId, schema.guests.id))
    .where(inArray(schema.commentLikes.commentId, commentIds))
    .orderBy(
      asc(schema.commentLikes.createdTime),
      asc(insertionOrder(schema.commentLikes))
    )
    .all();
  for (const { commentId, id, name, avatarUrl } of rows) {
    const likes = byComment.get(commentId) ?? [];
    likes.push({ id, name, avatarUrl });
    byComment.set(commentId, likes);
  }
  return byComment;
}

function listComments(db: DB, rows: CommentRow[]): Comment[] {
  const likes = selectLikes(
    db,
    rows.map((r) => r.id)
  );
  return rows.map((row) => toComment(row, likes.get(row.id)));
}

function createdComment(db: DB, id: string, data: CommentCreateData): Comment {
  const author = db
    .select({ id: schema.guests.id, name: schema.guests.name })
    .from(schema.guests)
    .where(eq(schema.guests.id, data.authorId))
    .get();
  return {
    id,
    parentId: data.parentId ?? null,
    body: data.body,
    deleted: false,
    createdTime: data.createdTime,
    editedTime: null,
    author: author ?? null,
    likes: [],
  };
}

// Ids are random nanoids, so they can't break a tie between two rows written in
// the same millisecond; the implicit rowid is insertion order.
function insertionOrder(table: SQLiteTable): SQL {
  return sql`${table}.rowid`;
}

function toComment(row: CommentRow, likes: CommentLiker[] = []): Comment {
  return {
    id: row.id,
    parentId: row.parentId,
    body: row.body,
    deleted: row.deleted,
    createdTime: new Date(row.createdTime),
    editedTime: row.editedTime ? new Date(row.editedTime) : null,
    author:
      row.authorId && row.authorName
        ? { id: row.authorId, name: row.authorName }
        : null,
    likes,
  };
}

// ── Scope-agnostic core ───────────────────────────────────────────────────────

export class SqliteCommentsRepository implements CommentsRepository {
  constructor(private readonly db: DB) {}

  async listByAuthor(guestId: string): Promise<AuthoredComment[]> {
    const authored = and(
      eq(schema.comments.authorId, guestId),
      eq(schema.comments.deleted, false)
    );
    const mine = this.db
      .select({
        id: schema.comments.id,
        body: schema.comments.body,
        createdTime: schema.comments.createdTime,
        seq: sql<number>`${schema.comments}.rowid`,
      })
      .from(schema.comments)
      .where(authored)
      .all();
    if (mine.length === 0) return [];
    const ids = this.db
      .select({ id: schema.comments.id })
      .from(schema.comments)
      .where(authored);

    const proposals = this.db
      .select({
        id: schema.proposalComments.commentId,
        subjectId: schema.sessionProposals.id,
        title: schema.sessionProposals.title,
        eventName: schema.events.name,
        eventSlug: schema.events.slug,
      })
      .from(schema.proposalComments)
      .innerJoin(
        schema.sessionProposals,
        eq(schema.proposalComments.proposalId, schema.sessionProposals.id)
      )
      .innerJoin(
        schema.events,
        eq(schema.sessionProposals.eventId, schema.events.id)
      )
      .where(inArray(schema.proposalComments.commentId, ids))
      .all();
    const sessions = this.db
      .select({
        id: schema.sessionComments.commentId,
        subjectId: schema.sessions.id,
        title: schema.sessions.title,
        eventName: schema.events.name,
        eventSlug: schema.events.slug,
      })
      .from(schema.sessionComments)
      .innerJoin(
        schema.sessions,
        eq(schema.sessionComments.sessionId, schema.sessions.id)
      )
      .innerJoin(schema.events, eq(schema.sessions.eventId, schema.events.id))
      .where(inArray(schema.sessionComments.commentId, ids))
      .all();
    const profiles = this.db
      .select({
        id: schema.profileComments.commentId,
        subjectId: schema.guests.id,
        title: schema.guests.name,
        eventName: schema.events.name,
        eventSlug: schema.events.slug,
      })
      .from(schema.profileComments)
      .innerJoin(
        schema.guests,
        eq(schema.profileComments.profileId, schema.guests.id)
      )
      .innerJoin(
        schema.events,
        eq(schema.profileComments.eventId, schema.events.id)
      )
      .where(inArray(schema.profileComments.commentId, ids))
      .all();

    const subjects = new Map<
      string,
      Pick<AuthoredComment, "kind" | "subjectId" | "subjectTitle" | "event">
    >();
    const place = (
      kind: AuthoredComment["kind"],
      rows: {
        id: string;
        subjectId: string;
        title: string;
        eventName?: string;
        eventSlug?: string;
      }[]
    ) => {
      for (const r of rows)
        subjects.set(r.id, {
          kind,
          subjectId: r.subjectId,
          subjectTitle: r.title,
          event:
            r.eventName && r.eventSlug
              ? { name: r.eventName, slug: r.eventSlug }
              : null,
        });
    };
    place("proposal", proposals);
    place("session", sessions);
    place("profile", profiles);

    const replies = new Map(
      this.db
        .select({
          id: schema.comments.parentId,
          n: sql<number>`count(*)`,
        })
        .from(schema.comments)
        .where(
          and(
            inArray(schema.comments.parentId, ids),
            eq(schema.comments.deleted, false)
          )
        )
        .groupBy(schema.comments.parentId)
        .all()
        .map((r) => [r.id, r.n])
    );
    const likes = new Map(
      this.db
        .select({
          id: schema.commentLikes.commentId,
          n: sql<number>`count(*)`,
        })
        .from(schema.commentLikes)
        .where(inArray(schema.commentLikes.commentId, ids))
        .groupBy(schema.commentLikes.commentId)
        .all()
        .map((r) => [r.id, r.n])
    );

    return mine
      .sort(
        (a, b) => b.createdTime.localeCompare(a.createdTime) || b.seq - a.seq
      )
      .flatMap((c) => {
        const subject = subjects.get(c.id);
        return subject
          ? [
              {
                id: c.id,
                ...subject,
                body: c.body,
                createdTime: new Date(c.createdTime),
                replyCount: replies.get(c.id) ?? 0,
                likeCount: likes.get(c.id) ?? 0,
              },
            ]
          : [];
      });
  }

  async findById(commentId: string): Promise<Comment | undefined> {
    const row = this.db
      .select(commentColumns)
      .from(schema.comments)
      .leftJoin(schema.guests, eq(schema.comments.authorId, schema.guests.id))
      .where(eq(schema.comments.id, commentId))
      .get();
    return (
      row && toComment(row, selectLikes(this.db, [commentId]).get(commentId))
    );
  }

  async setLike(data: {
    commentId: string;
    guestId: string;
    liked: boolean;
    createdTime: Date;
  }): Promise<void> {
    if (!data.liked) {
      this.db
        .delete(schema.commentLikes)
        .where(
          and(
            eq(schema.commentLikes.commentId, data.commentId),
            eq(schema.commentLikes.guestId, data.guestId)
          )
        )
        .run();
      return;
    }
    this.db
      .insert(schema.commentLikes)
      .values({
        commentId: data.commentId,
        guestId: data.guestId,
        createdTime: data.createdTime.toISOString(),
      })
      .onConflictDoNothing()
      .run();
  }

  async update(
    id: string,
    data: { body: string; editedTime: Date }
  ): Promise<void> {
    this.db
      .update(schema.comments)
      .set({ body: data.body, editedTime: data.editedTime.toISOString() })
      .where(eq(schema.comments.id, id))
      .run();
  }

  async delete(id: string): Promise<void> {
    this.db.transaction((tx) => {
      const hasReplies = (nodeId: string) =>
        tx
          .select({ id: schema.comments.id })
          .from(schema.comments)
          .where(eq(schema.comments.parentId, nodeId))
          .get() !== undefined;

      if (hasReplies(id)) {
        tx.update(schema.comments)
          .set({
            authorId: null,
            body: "",
            deleted: true,
            editedTime: null,
          })
          .where(eq(schema.comments.id, id))
          .run();
        tx.delete(schema.commentLikes)
          .where(eq(schema.commentLikes.commentId, id))
          .run();
        return;
      }

      let current = tx
        .select({
          id: schema.comments.id,
          parentId: schema.comments.parentId,
          deleted: schema.comments.deleted,
        })
        .from(schema.comments)
        .where(eq(schema.comments.id, id))
        .get();

      while (current) {
        const parentId = current.parentId;
        tx.delete(schema.comments)
          .where(eq(schema.comments.id, current.id))
          .run();
        if (!parentId) break;
        const parent = tx
          .select({
            id: schema.comments.id,
            parentId: schema.comments.parentId,
            deleted: schema.comments.deleted,
          })
          .from(schema.comments)
          .where(eq(schema.comments.id, parentId))
          .get();
        current =
          parent && parent.deleted && !hasReplies(parent.id)
            ? parent
            : undefined;
      }
    });
  }
}

// ── Per-subject repositories ─────────────────────────────────────────────────

type Tx = Parameters<Parameters<DB["transaction"]>[0]>[0];

// A subject's join table, reduced to what attaching and looking up need.
// `attach` is a callback rather than the table itself so each insert stays
// typed against its own column names.
type CommentJoin = {
  table: SQLiteTable;
  commentId: AnySQLiteColumn;
  subjectId: AnySQLiteColumn;
  /** Only a profile's thread is split by event. */
  eventId?: AnySQLiteColumn;
  attach: (
    tx: Tx,
    commentId: string,
    subjectId: string,
    eventId: string | undefined
  ) => void;
};

const JOINS: Record<"proposal" | "session" | "profile", CommentJoin> = {
  proposal: {
    table: schema.proposalComments,
    commentId: schema.proposalComments.commentId,
    subjectId: schema.proposalComments.proposalId,
    attach: (tx, commentId, proposalId) =>
      tx
        .insert(schema.proposalComments)
        .values({ commentId, proposalId })
        .run(),
  },
  session: {
    table: schema.sessionComments,
    commentId: schema.sessionComments.commentId,
    subjectId: schema.sessionComments.sessionId,
    attach: (tx, commentId, sessionId) =>
      tx.insert(schema.sessionComments).values({ commentId, sessionId }).run(),
  },
  profile: {
    table: schema.profileComments,
    commentId: schema.profileComments.commentId,
    subjectId: schema.profileComments.profileId,
    eventId: schema.profileComments.eventId,
    attach: (tx, commentId, profileId, eventId) => {
      if (!eventId) throw new Error("A profile comment needs an event");
      tx.insert(schema.profileComments)
        .values({ commentId, profileId, eventId })
        .run();
    },
  },
};

class SqliteSubjectCommentsRepository implements SubjectCommentsRepository {
  constructor(
    private readonly db: DB,
    private readonly join: CommentJoin
  ) {}

  async list(subjectId: string, eventId?: string): Promise<Comment[]> {
    const rows = this.db
      .select(commentColumns)
      .from(this.join.table)
      .innerJoin(schema.comments, eq(this.join.commentId, schema.comments.id))
      .leftJoin(schema.guests, eq(schema.comments.authorId, schema.guests.id))
      .where(
        and(
          eq(this.join.subjectId, subjectId),
          eventId && this.join.eventId
            ? eq(this.join.eventId, eventId)
            : undefined
        )
      )
      .orderBy(
        asc(schema.comments.createdTime),
        asc(insertionOrder(schema.comments))
      )
      .all();
    return listComments(this.db, rows);
  }

  async findSubjectId(commentId: string): Promise<string | undefined> {
    return this.db
      .select({ subjectId: this.join.subjectId })
      .from(this.join.table)
      .where(eq(this.join.commentId, commentId))
      .get()?.subjectId as string | undefined;
  }

  async eventOf(commentId: string): Promise<string | undefined> {
    const column = this.join.eventId;
    if (!column) return undefined;
    return this.db
      .select({ eventId: column })
      .from(this.join.table)
      .where(eq(this.join.commentId, commentId))
      .get()?.eventId as string | undefined;
  }

  async create(data: {
    subjectId: string;
    eventId?: string;
    authorId: string;
    parentId?: string;
    body: string;
    createdTime: Date;
  }): Promise<Comment> {
    const id = nanoid();
    this.db.transaction((tx) => {
      tx.insert(schema.comments)
        .values({
          id,
          authorId: data.authorId,
          parentId: data.parentId ?? null,
          body: data.body,
          createdTime: data.createdTime.toISOString(),
        })
        .run();
      this.join.attach(tx, id, data.subjectId, data.eventId);
    });
    return createdComment(this.db, id, data);
  }
}

export function sqliteSubjectCommentsRepository(
  db: DB,
  subject: keyof typeof JOINS
): SubjectCommentsRepository {
  return new SqliteSubjectCommentsRepository(db, JOINS[subject]);
}
