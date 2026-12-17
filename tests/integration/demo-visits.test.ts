// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from "vitest";

import { BANNER } from "@/server/demo/banner";
import { VISIT_SCRIPT } from "@/server/demo/visits";

function open(url: string, referrer = "") {
  const sendBeacon = vi.fn<(url: string) => boolean>(() => true);
  vi.stubGlobal("location", new URL(url));
  vi.stubGlobal("navigator", { sendBeacon });
  vi.spyOn(document, "referrer", "get").mockReturnValue(referrer);
  // eslint-disable-next-line @typescript-eslint/no-implied-eval, @typescript-eslint/no-unsafe-call
  new Function(VISIT_SCRIPT)();
  return sendBeacon.mock.calls.map(([sent]) => new URL(sent));
}

describe("counting visits to the demo", { tags: ["024-US3"] }, () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("is part of every demo page", () => {
    expect(BANNER).toContain(VISIT_SCRIPT);
  });

  it("counts an arrival and where it came from", () => {
    const [sent, ...more] = open(
      "https://demo.schellingboard.org/",
      "https://schellingboard.org/"
    );

    expect(more).toEqual([]);
    expect(sent.origin + sent.pathname).toBe(
      "https://schellingboard.goatcounter.com/count"
    );
    expect(sent.searchParams.get("p")).toBe("demo.schellingboard.org/");
    expect(sent.searchParams.get("r")).toBe("https://schellingboard.org/");
  });

  it("does not disclose which page was opened", () => {
    const [sent] = open(
      "https://demo.schellingboard.org/join/secret-token?q=secret-search"
    );

    expect(sent.href).not.toContain("secret");
    expect(sent.searchParams.get("p")).toBe("demo.schellingboard.org/");
  });

  it("does not count moving around inside the demo", () => {
    expect(
      open(
        "https://demo.schellingboard.org/hackathon",
        "https://demo.schellingboard.org/"
      )
    ).toEqual([]);
  });

  it("does not count a demo that runs somewhere else", () => {
    expect(open("http://localhost:3000/")).toEqual([]);
  });
});
