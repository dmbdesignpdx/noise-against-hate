// Theirs
import { describe, expect, test } from "bun:test";
import { render, screen } from "@testing-library/react";

// Ours
import { Shero } from "@/components/shero";
import { homeMetaData } from "@/content/meta";

describe("Shero", () => {
  test("renders its default content and state", () => {
    render(<Shero />);

    const title = screen.getByText(homeMetaData.title);
    const desc = screen.getByText(homeMetaData.description);

    expect(title).toBeInTheDocument();
    expect(desc).toBeInTheDocument();
  });
});
