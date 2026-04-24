import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, it, expect } from "vitest";
import HomePage from "@/pages/HomePage";

describe("HomePage", () => {
  it("renders article list", () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );
    expect(screen.getByTestId("home-page")).toBeInTheDocument();
    const cards = screen.getAllByTestId("article-card");
    expect(cards.length).toBe(23);
  });

  it("each article card has a title link", () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );
    const links = screen.getAllByTestId("article-link");
    expect(links.length).toBe(23);
    expect(links[0]).toHaveAttribute("href", expect.stringContaining("/article/"));
  });
});
