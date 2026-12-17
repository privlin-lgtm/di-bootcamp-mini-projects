import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ColumnRight } from "./ColumnRight";

describe("ColumnRight", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("replaces only the crashing paragraph with the error fallback", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const user = userEvent.setup();

    render(<ColumnRight />);

    expect(screen.getByText(/I live to crash/)).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "Replace string with object" }),
    );

    expect(
      screen.getByText("An error has occurred in this component."),
    ).toBeInTheDocument();
    expect(screen.queryByText(/I live to crash/)).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Right column" })).toBeVisible();
    expect(
      screen.getByRole("button", { name: "Replace string with object" }),
    ).toBeVisible();
    expect(
      screen.getByRole("button", { name: "Invoke event handler" }),
    ).toBeVisible();
  });

  it("does not catch errors thrown by an event handler", () => {
    const eventErrors = [];
    const handleError = (event) => {
      event.preventDefault();
      eventErrors.push(event.error);
    };
    window.addEventListener("error", handleError);
    render(<ColumnRight />);

    try {
      fireEvent.click(
        screen.getByRole("button", { name: "Invoke event handler" }),
      );
    } finally {
      window.removeEventListener("error", handleError);
    }

    expect(eventErrors).toHaveLength(1);
    expect(eventErrors[0]).toHaveProperty("message", "Event handler error");
    expect(
      screen.queryByText("An error has occurred in this component."),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Right column" })).toBeVisible();
  });
});
