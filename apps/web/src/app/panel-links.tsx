import type { ReactNode } from "react";

import { InAppLinks } from "./in-app-links";
import { type PanelItem, sessionFormOf } from "./panel-history";
import { usePanel } from "./use-panel";

const PROFILE_PATH = /^\/([^/]+)\/people\/([^/]+)\/?$/;

export function profileOf(pathname: string) {
  const [, slug, id] = PROFILE_PATH.exec(pathname) ?? [];
  if (slug === undefined) return null;
  try {
    return { slug, id: decodeURIComponent(id) };
  } catch {
    return null;
  }
}

const EVENT_PATH = /^\/([^/]+)\/(sessions|proposals|meetings)\/([^/]+)\/?$/;
const NOT_A_PROPOSAL = new Set(["new", "quick-voting"]);
const FORM_PATH = /^\/([^/]+)\/proposals\/(?:new|([^/]+)\/edit)\/?$/;

function eventItemOf(pathname: string, search = ""): PanelItem | null {
  const slugOf = /^\/([^/]+)\//.exec(pathname)?.[1];
  const form = slugOf ? sessionFormOf(slugOf, pathname, search) : null;
  if (form) return form;
  const [, formSlug, formId] = FORM_PATH.exec(pathname) ?? [];
  if (formSlug) {
    try {
      return {
        kind: "proposal-form",
        slug: formSlug,
        id: formId === undefined ? undefined : decodeURIComponent(formId),
      };
    } catch {
      return null;
    }
  }
  const [, slug, kind, raw] = EVENT_PATH.exec(pathname) ?? [];
  if (!slug || (kind === "proposals" && NOT_A_PROPOSAL.has(raw))) return null;
  try {
    const id = decodeURIComponent(raw);
    return kind === "sessions"
      ? { kind: "session", slug, id }
      : kind === "proposals"
        ? { kind: "proposal", slug, id }
        : { kind: "meeting", slug, id };
  } catch {
    return null;
  }
}

/**
 * Opens a link to a profile, or to a session, proposal or 1-on-1 of any event,
 * in the side panel whatever page it is on. An event's own pages open theirs first.
 */
export function PanelLinks({ children }: { children: ReactNode }) {
  const { open } = usePanel();
  return (
    <InAppLinks
      className="contents"
      owns={({ pathname, search }) =>
        pathname === "/guests/edit" ||
        profileOf(pathname) !== null ||
        eventItemOf(pathname, search) !== null
      }
      intercept={(url, link) => {
        const profile = profileOf(url.pathname);
        const item: PanelItem | null =
          url.pathname === "/guests/edit"
            ? { kind: "profile-form" }
            : profile === null
              ? eventItemOf(url.pathname, url.search)
              : { kind: "profile", ...profile };
        if (!item) return false;
        if (item.kind === "session")
          item.record = url.searchParams.get("record") === "count";
        open(item, {
          fromPanel: link.closest("[data-side-panel]") !== null,
          hash: url.hash,
        });
        return true;
      }}
    >
      {children}
    </InAppLinks>
  );
}
