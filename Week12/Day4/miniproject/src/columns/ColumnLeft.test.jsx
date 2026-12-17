import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axios from "axios";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ColumnLeft } from "./ColumnLeft";

vi.mock("axios", () => ({
  default: {
    get: vi.fn(),
  },
}));

describe("ColumnLeft", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("loads and renders two images from the image API", async () => {
    axios.get.mockResolvedValue({
      data: [
        { author: "Ada", download_url: "https://example.com/ada.jpg" },
        { author: "Grace", download_url: "https://example.com/grace.jpg" },
      ],
    });
    const user = userEvent.setup();

    render(<ColumnLeft />);
    await user.click(screen.getByRole("button", { name: "Get images" }));

    expect(axios.get).toHaveBeenCalledWith(
      "https://picsum.photos/v2/list?page=0&limit=2",
    );
    const images = await screen.findAllByRole("img");
    expect(images).toHaveLength(2);
    expect(images[0]).toHaveAttribute("alt", "Ada");
    expect(images[1]).toHaveAttribute("alt", "Grace");
  });
});
