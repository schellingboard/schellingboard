import { peopleLinks } from "../people/links";

export type ProposalLinks = {
  schedule: string;
  proposals: string;
  add: string;
  quickVoting: string;
  view: (proposalId: string) => string;
  edit: (proposalId: string) => string;
  scheduleProposal: (proposalId: string) => string;
  guest: (guestId: string) => string;
  session: (sessionId: string) => string;
};

/** Every address is the SPA's. */
export function proposalLinks(eventSlug: string): ProposalLinks {
  const base = `/${eventSlug}/proposals`;
  return {
    schedule: `/${eventSlug}/schedule`,
    proposals: base,
    add: `${base}/new`,
    quickVoting: `${base}/quick-voting`,
    view: (id) => `${base}/${encodeURIComponent(id)}`,
    edit: (id) => `${base}/${id}/edit`,
    scheduleProposal: (id) =>
      `/${eventSlug}/sessions/new?${new URLSearchParams({ proposalID: id })}`,
    guest: peopleLinks(eventSlug).guest,
    session: (id) => `/${eventSlug}/sessions/${encodeURIComponent(id)}`,
  };
}
