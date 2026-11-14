import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { fakeApi, type FakeHandler, problem } from "../../commands/fake-api";
import { signInCalls } from "../../commands/sign-in";
import { NoticeProvider } from "../../ui/notices";
import { DeleteAccount } from "./delete-account";

afterEach(cleanup);

const item = (title: string) => ({ title, eventName: "Alpha Conf" });
const preview = {
  sessions: [item("Solo talk")],
  proposals: [item("Solo idea")],
  leftSessions: [item("Panel")],
  leftProposals: [],
  comments: 3,
  meetings: 1,
};

function setup(authProtected: boolean, handler: FakeHandler) {
  const { api, calls } = fakeApi(handler);
  const onDeleted = vi.fn();
  render(
    <NoticeProvider>
      <DeleteAccount
        name="Ada"
        authProtected={authProtected}
        calls={signInCalls(api)}
        onDeleted={onDeleted}
      />
    </NoticeProvider>
  );
  return { calls, onDeleted };
}

describe("deleting one's own account", { tags: ["023-US8"] }, () => {
  it("says a picked protected name must log in first", async () => {
    const user = userEvent.setup();
    setup(true, () => problem(403, "guest.protected"));

    await user.click(screen.getByRole("button", { name: "Delete my account" }));

    expect((await screen.findByRole("alert")).textContent).toBe(
      "This name is protected. Sign in with its password."
    );
  });

  it("lists what goes and deletes once the name is typed", async () => {
    const user = userEvent.setup();
    const { calls, onDeleted } = setup(true, (call) =>
      call.method === "GET"
        ? Response.json(preview)
        : new Response(null, { status: 204 })
    );

    await user.click(screen.getByRole("button", { name: "Delete my account" }));

    await waitFor(() =>
      expect(document.activeElement).toBe(
        screen.getByLabelText("Type your name to confirm")
      )
    );
    const goes = await screen.findByRole("list", { name: /host them alone/ });
    expect(goes.textContent).toContain("Solo talk (Alpha Conf)");
    expect(goes.textContent).toContain("Solo idea (Alpha Conf)");
    expect(
      screen.getByRole("list", { name: /other hosts keep/ }).textContent
    ).toContain("Panel (Alpha Conf)");
    expect(screen.getByText(/3 comments, 1 1-on-1/)).toBeTruthy();

    const confirm = screen.getByRole("button", { name: "Confirm delete" });
    expect(confirm.hasAttribute("disabled")).toBe(true);
    await user.type(screen.getByLabelText("Type your name to confirm"), "Ada");
    await user.click(confirm);

    await waitFor(() => expect(onDeleted).toHaveBeenCalled());
    expect(calls.at(-1)).toMatchObject({
      method: "DELETE",
      path: "/api/v1/me",
    });
  });

  it("explains instead of listing for the last site admin", async () => {
    const user = userEvent.setup();
    setup(true, () => problem(409, "siteAdmin.last"));

    await user.click(screen.getByRole("button", { name: "Delete my account" }));

    expect(await screen.findByText(/You are the last site admin/)).toBeTruthy();
    expect(screen.queryByLabelText("Type your name to confirm")).toBeNull();
  });
});
