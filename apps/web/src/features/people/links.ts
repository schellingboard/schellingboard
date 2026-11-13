export type PeopleLinks = {
  guest: (guestId: string) => string;
  edit: string;
};

export const peopleLinks = (slug: string): PeopleLinks => ({
  guest: (id) => `/${slug}/people/${encodeURIComponent(id)}`,
  edit: "/guests/edit",
});

/** A profile from a page outside any event; it redirects into one of the viewer's events. */
export const looseProfileHref = (guestId: string) =>
  `/guests/${encodeURIComponent(guestId)}`;

export type ProfileLinks = {
  edit: string;
  /** A profile on its own, as a comment author or a comment permalink points at it. */
  guest: (guestId: string) => string;
  session: (eventSlug: string, sessionId: string) => string;
  proposal: (eventSlug: string, proposalId: string) => string;
};

export const sessionHref = (eventSlug: string, id: string) =>
  `/${eventSlug}/sessions/${encodeURIComponent(id)}`;
export const proposalHref = (eventSlug: string, id: string) =>
  `/${eventSlug}/proposals/${encodeURIComponent(id)}`;

export const profileLinks = (slug: string): ProfileLinks => ({
  edit: "/guests/edit",
  guest: peopleLinks(slug).guest,
  session: sessionHref,
  proposal: proposalHref,
});
