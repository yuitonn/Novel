import { authRoutes } from "@/router/routes/auth";
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";

// useAuthContextをモック（状態のみ）
vi.mock("@/contexts/AuthContext", () => ({
  useAuthContext: () => ({
    user: null,
    session: null,
    profile: null,
    loading: false,
    setProfile: vi.fn(),
  }),
  useSupabaseAuth: () => ({
    user: null,
    session: null,
    profile: null,
    loading: false,
    setProfile: vi.fn(),
  }),
}));

// authApiをモック
vi.mock("@/features/auth/api/authApi", () => ({
  authApi: {
    signUp: vi.fn(),
    signIn: vi.fn(),
    signInWithGoogle: vi.fn(),
    signOut: vi.fn(),
    resetPassword: vi.fn(),
    deleteAccount: vi.fn(),
    getAccessToken: vi.fn(),
    resendConfirmationEmail: vi.fn(),
  },
}));

// supabaseApiをモック
vi.mock("@/api/supabaseApi", () => ({
  userApi: {
    fetch: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
  },
}));

/**
 * Auth Routes Tests
 * ルートベースの認証画面テスト
 */
describe("Auth Routes", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderRoute = (path: string) => {
    const router = createMemoryRouter(authRoutes, {
      initialEntries: [path],
    });
    return render(<RouterProvider router={router} />);
  };

  it("should render login page at /auth/login", () => {
    renderRoute("/auth/login");
    expect(screen.getByText("おかえりなさい")).toBeInTheDocument();
    expect(screen.getByText("パスワードを忘れた方")).toBeInTheDocument();
  });

  it("should render signup page at /auth/signup", () => {
    renderRoute("/auth/signup");
    expect(screen.getByText("はじめまして！")).toBeInTheDocument();
    expect(screen.getByLabelText("お名前")).toBeInTheDocument();
  });

  it("should render forgot password page at /auth/forgot-password", () => {
    renderRoute("/auth/forgot-password");
    expect(screen.getByText("パスワードをリセット")).toBeInTheDocument();
    expect(screen.getByText("リセットメールを送信")).toBeInTheDocument();
  });

  it("should render email sent page at /auth/email-sent", () => {
    renderRoute("/auth/email-sent?email=test@example.com&purpose=signup");
    expect(screen.getByText("確認メールを送信しました")).toBeInTheDocument();
  });

  it("should render link error page at /auth/link-error", () => {
    renderRoute("/auth/link-error?error=テストエラー");
    expect(screen.getByText("リンクが無効です")).toBeInTheDocument();
    expect(screen.getByText("テストエラー")).toBeInTheDocument();
  });

  it("should redirect /auth to /auth/login", () => {
    renderRoute("/auth");
    expect(screen.getByText("おかえりなさい")).toBeInTheDocument();
  });
});
