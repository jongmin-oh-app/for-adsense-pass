import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { describe, it, expect } from "vitest";
import StaticPage from "@/pages/StaticPage";

describe("StaticPage", () => {
  it("renders about page", () => {
    render(
      <MemoryRouter initialEntries={["/page/about"]}>
        <Routes>
          <Route path="/page/:slug" element={<StaticPage />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByTestId("static-page")).toBeInTheDocument();
  });

  it("renders 404 for unknown page", () => {
    render(
      <MemoryRouter initialEntries={["/page/nonexistent"]}>
        <Routes>
          <Route path="/page/:slug" element={<StaticPage />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByText("페이지를 찾을 수 없습니다")).toBeInTheDocument();
  });
});
