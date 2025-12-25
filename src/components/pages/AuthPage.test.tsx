import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { describe, expect, it } from "vitest";
import { AuthPage } from "./AuthPage";

/**
 * AuthPage Routing Tests
 * Requirements: 3.1, 3.2, 3.3
 */
describe("AuthPage Routing", () => {
  it('should render AuthPage when visiting "/auth"', () => {
    render(
      <MemoryRouter initialEntries={["/auth"]}>
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
        </Routes>
      </MemoryRouter>
    );

    // AuthPageの主要な要素が表示されていることを確認
    expect(screen.getByText("戻る")).toBeInTheDocument();
    // 複数の「ログイン」ボタンがあるため、getAllByTextを使用
    expect(screen.getAllByText("ログイン").length).toBeGreaterThan(0);
    expect(screen.getAllByText("新規登録").length).toBeGreaterThan(0);
  });

  it('should display login form when visiting "/auth?mode=login"', () => {
    render(
      <MemoryRouter initialEntries={["/auth?mode=login"]}>
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
        </Routes>
      </MemoryRouter>
    );

    // ログインモードの表示を確認
    // Requirements: 3.2
    expect(screen.getByText("おかえりなさい")).toBeInTheDocument();
    // 名前フィールドは表示されない（ログインモード）
    expect(screen.queryByLabelText("お名前")).not.toBeInTheDocument();
    // パスワードを忘れた方リンクが表示される
    expect(screen.getByText("パスワードを忘れた方")).toBeInTheDocument();
  });

  it('should display signup form when visiting "/auth?mode=signup"', () => {
    render(
      <MemoryRouter initialEntries={["/auth?mode=signup"]}>
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
        </Routes>
      </MemoryRouter>
    );

    // 新規登録モードの表示を確認
    // Requirements: 3.3
    expect(screen.getByText("はじめまして！")).toBeInTheDocument();
    // 名前フィールドが表示される（新規登録モード）
    expect(screen.getByLabelText("お名前")).toBeInTheDocument();
    // パスワードを忘れた方リンクは表示されない
    expect(screen.queryByText("パスワードを忘れた方")).not.toBeInTheDocument();
  });

  it("should default to login mode when no mode parameter is provided", () => {
    render(
      <MemoryRouter initialEntries={["/auth"]}>
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
        </Routes>
      </MemoryRouter>
    );

    // デフォルトはログインモード
    expect(screen.getByText("おかえりなさい")).toBeInTheDocument();
    expect(screen.queryByLabelText("お名前")).not.toBeInTheDocument();
  });
});
