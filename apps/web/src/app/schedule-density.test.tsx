import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { Appearance } from "../features/settings/settings-screen";
import { scheduleSlotHeight } from "./schedule-density";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

describe("schedule slot height", { tags: ["007-US17"] }, () => {
  it("expands short days, keeps long days compact and caps the height", () => {
    expect(scheduleSlotHeight("auto", 4, 400)).toBe(100);
    expect(scheduleSlotHeight("auto", 20, 320)).toBe(44);
    expect(scheduleSlotHeight("auto", 1, 1000)).toBe(132);
    expect(scheduleSlotHeight("auto", 0, 1000)).toBe(44);
  });

  it("uses fixed heights for explicit choices, even on small screens", () => {
    expect(scheduleSlotHeight("small", 4, 1000)).toBe(44);
    expect(scheduleSlotHeight("medium", 4, 100)).toBe(88);
    expect(scheduleSlotHeight("large", 4, 100)).toBe(132);
  });

  it("remembers the setting across visits and can return to automatic", async () => {
    const user = userEvent.setup();
    render(<Appearance />);
    const select = screen.getByRole("combobox", {
      name: "Schedule slot height",
    });
    expect((select as HTMLSelectElement).value).toBe("auto");
    await user.selectOptions(select, "large");
    cleanup();
    render(<Appearance />);
    expect(
      screen.getByRole<HTMLSelectElement>("combobox", {
        name: "Schedule slot height",
      }).value
    ).toBe("large");
    await user.selectOptions(
      screen.getByRole("combobox", { name: "Schedule slot height" }),
      "auto"
    );
    cleanup();
    render(<Appearance />);
    expect(
      screen.getByRole<HTMLSelectElement>("combobox", {
        name: "Schedule slot height",
      }).value
    ).toBe("auto");
  });
});
