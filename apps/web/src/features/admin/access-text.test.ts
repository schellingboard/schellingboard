import { describe, expect, it } from "vitest";

import { changeEffects, peopleText } from "./access-text";

describe("access text", { tags: ["023-US1"] }, () => {
  it("says who loses access when an event leaves public", () => {
    const saved = { readAccess: "public", identityMode: "verified" } as const;

    expect(changeEffects(saved, { ...saved, readAccess: "link" })[0]).toBe(
      "Everyone without the event link loses access."
    );
    expect(
      changeEffects(saved, { ...saved, readAccess: "participants" })[0]
    ).toMatch(/not a signed-in member loses access/);
  });

  it("warns when people lose access although the program stays public", () => {
    const open = { readAccess: "public", identityMode: "open" } as const;
    const link = { readAccess: "link", identityMode: "verified" } as const;
    const publicVerified = {
      readAccess: "public",
      identityMode: "verified",
    } as const;

    expect(changeEffects(open, publicVerified)).toContain(
      "Only signed-in members can see the attendees and their profiles."
    );
    expect(changeEffects(link, publicVerified)).toContain(
      "Only signed-in members can see the attendees and their profiles."
    );
  });

  it("says nothing when nothing changes", () => {
    const same = { readAccess: "link", identityMode: "open" } as const;
    expect(changeEffects(same, same)).toEqual([]);
  });

  it("says that a public open event shows its people to everyone", () => {
    expect(peopleText({ readAccess: "public", identityMode: "open" })).toMatch(
      /^Everyone can see/
    );
    expect(
      peopleText({ readAccess: "public", identityMode: "verified" })
    ).toMatch(/^Only signed-in members/);
  });
});
