import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, it, expect } from "vitest";
import Layout from "@/components/Layout";

describe("Layout", () => {
  const renderLayout = () =>
    render(
      <MemoryRouter>
        <Layout />
      </MemoryRouter>,
    );

  it("renders header with site title", () => {
    renderLayout();
    expect(screen.getByTestId("header")).toBeInTheDocument();
    expect(screen.getByText("번아웃 정보 블로그")).toBeInTheDocument();
  });

  it("renders category navigation links", () => {
    renderLayout();
    expect(screen.getByText("직업별 번아웃")).toBeInTheDocument();
    expect(screen.getByText("회복·예방 루틴")).toBeInTheDocument();
    expect(screen.getByText("주변과 조직")).toBeInTheDocument();
  });

  it("renders about and contact links in header", () => {
    renderLayout();
    expect(screen.getByText("소개")).toBeInTheDocument();
    expect(screen.getByText("문의")).toBeInTheDocument();
  });

  it("renders footer with privacy and terms links", () => {
    renderLayout();
    expect(screen.getByTestId("footer")).toBeInTheDocument();
    expect(screen.getByText("개인정보처리방침")).toBeInTheDocument();
    expect(screen.getByText("이용약관")).toBeInTheDocument();
  });
});
