import { describe, expect, it } from "vitest";

import { fakeApi, problem } from "../commands/fake-api";
import { createAdminLabelsQuery } from "./admin-labels";

const label = {
  id: "l1",
  eventId: "e1",
  name: "Orga team",
  description: "",
  color: "rose",
};

describe("the admin labels", { tags: ["011-US7"] }, () => {
  it("skips an event deleted since the list was loaded", async () => {
    const { api } = fakeApi((call) =>
      call.path.includes("/e2/")
        ? problem(404, "event.notFound")
        : Response.json([label])
    );
    const query = createAdminLabelsQuery({ api, eventIds: ["e1", "e2"] });

    await query.load();

    expect(query.get()).toEqual({ status: "ready", labels: [label] });
  });

  it("reports any other refusal", async () => {
    const { api } = fakeApi(() => problem(403, "admin.required"));
    const query = createAdminLabelsQuery({ api, eventIds: ["e1"] });

    await query.load();

    expect(query.get()).toEqual({ status: "error", code: "admin.required" });
  });
});
