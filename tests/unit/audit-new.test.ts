import { describe, expect, it } from "vitest";

import { newAdvisories } from "@/scripts/audit-new";

const advisory = (url: string, severity = "high") => ({
  url,
  severity,
  title: url,
});

describe("newAdvisories", () => {
  it("reports a high advisory that the base does not have", () => {
    expect(newAdvisories({}, { parse5: [advisory("a")] })).toEqual([
      { name: "parse5", ...advisory("a") },
    ]);
  });

  it("ignores an advisory that the base already has", () => {
    const report = { parse5: [advisory("a")] };
    expect(newAdvisories(report, report)).toEqual([]);
  });

  it("tells apart the same advisory on another package", () => {
    expect(
      newAdvisories({ one: [advisory("a")] }, { two: [advisory("a")] })
    ).toHaveLength(1);
  });

  it("reports critical but not moderate advisories", () => {
    const head = {
      pkg: [advisory("a", "moderate"), advisory("b", "critical")],
    };
    expect(newAdvisories({}, head).map((a) => a.url)).toEqual(["b"]);
  });
});
