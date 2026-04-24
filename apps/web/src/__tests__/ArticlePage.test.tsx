import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { describe, it, expect } from "vitest";
import ArticlePage from "@/pages/ArticlePage";

describe("ArticlePage", () => {
  it("renders article content", () => {
    render(
      <MemoryRouter initialEntries={["/article/01-번아웃-증후군이란"]}>
        <Routes>
          <Route path="/article/:slug" element={<ArticlePage />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByTestId("article-page")).toBeInTheDocument();
    expect(screen.getByTestId("article-title")).toHaveTextContent("번아웃 증후군이란");
  });

  it("renders 404 for unknown slug", () => {
    render(
      <MemoryRouter initialEntries={["/article/nonexistent"]}>
        <Routes>
          <Route path="/article/:slug" element={<ArticlePage />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByText("글을 찾을 수 없습니다")).toBeInTheDocument();
  });
});
