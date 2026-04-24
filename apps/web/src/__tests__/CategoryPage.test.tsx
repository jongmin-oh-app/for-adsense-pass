import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { describe, it, expect } from "vitest";
import CategoryPage from "@/pages/CategoryPage";

describe("CategoryPage", () => {
  it("filters articles by category", () => {
    render(
      <MemoryRouter initialEntries={["/category/category3-주변과조직"]}>
        <Routes>
          <Route path="/category/:slug" element={<CategoryPage />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByTestId("category-page")).toBeInTheDocument();
    const cards = screen.getAllByTestId("article-card");
    expect(cards.length).toBe(5);
  });

  it("shows category name", () => {
    render(
      <MemoryRouter initialEntries={["/category/category3-주변과조직"]}>
        <Routes>
          <Route path="/category/:slug" element={<CategoryPage />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByTestId("category-title")).toHaveTextContent("주변과 조직");
  });
});
