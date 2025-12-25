import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { describe, expect, it } from "vitest";
import { LandingPage } from "./LandingPage";

/**
 * LandingPage Routing Tests
 * Requirements: 2.1
 */
describe("LandingPage Routing", () => {
  it('should render LandingPage when visiting "/"', () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
        </Routes>
      </MemoryRouter>
    );

    // LandingPageの主要な要素が表示されていることを確認
    expect(screen.getByText("未知への恐怖を、")).toBeInTheDocument();
    expect(screen.getByText("既知の安心に。")).toBeInTheDocument();
    expect(screen.getByText("ログイン")).toBeInTheDocument();
    expect(screen.getAllByText("今すぐはじめる").length).toBeGreaterThan(0);
  });
});
