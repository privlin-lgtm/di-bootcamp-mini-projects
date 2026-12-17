import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import App from "./App";

describe("weather app", () => {
  beforeEach(() => localStorage.clear());

  it("searches for a city, saves it, and removes it from favorites", async () => {
    render(<App />);

    fireEvent.change(screen.getByRole("textbox", { name: /search city/i }), {
      target: { value: "Tel Aviv" },
    });
    fireEvent.submit(screen.getByRole("textbox", { name: /search city/i }));

    expect(
      await screen.findByRole("heading", { name: "Tel Aviv" }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /save to favorites/i }));
    fireEvent.click(screen.getByRole("link", { name: /favorites/i }));

    expect(await screen.findByText("Tel Aviv")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /remove tel aviv/i }));
    expect(screen.queryByText("Tel Aviv")).not.toBeInTheDocument();
  });
});
