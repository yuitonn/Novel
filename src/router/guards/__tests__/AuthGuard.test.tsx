import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthGuard } from "../AuthGuard";

// useSupabaseAuthをモック
const mockUseSupabaseAuth = vi.fn();

vi.mock("@/lib/auth-context", () => ({
  useSupabaseAuth: () => mockUseSupabaseAuth(),
}));

/**
 * AuthGuard テスト
 * Property 2: AuthGuard Redirect Behavior
 * Property 3: AuthGuard Render Behavior
 * Validates: Requirements 5.1, 5.2, 5.3
 */
describe("AuthGuard", () => {
  const ProtectedContent = () => <div>Protected Content</div>;
  const LoginPage = () => <div>Login Page</div>;

  const renderWithRouter = (initialPath: string) => {
    return render(
      <MemoryRouter initialEntries={[initialPath]}>
        <Routes>
          <Route path="/auth" element={<LoginPage />} />
          <Route
            path="/protected"
            element={
              <AuthGuard>
                <ProtectedContent />
              </AuthGuard>
            }
          />
        </Routes>
      </MemoryRouter>
    );
  };

  beforeEach(() => {
    vi.clearAllMocks();
    // デフォルトは認証済み状態
    mockUseSupabaseAuth.mockReturnValue({
      user: { id: "test-user-id", email: "test@example.com" },
      session: { access_token: "test-token" },
      profile: null,
      loading: false,
      signUp: vi.fn(),
      signIn: vi.fn(),
      signInWithGoogle: vi.fn(),
      signOut: vi.fn(),
      updateProfile: vi.fn(),
      refreshProfile: vi.fn(),
      deleteAccount: vi.fn(),
      resendConfirmationEmail: vi.fn(),
      resetPassword: vi.fn(),
    });
  });

  describe("Property 3: AuthGuard Render Behavior", () => {
    it("認証済みユーザーは保護されたコンテンツを表示できる", () => {
      renderWithRouter("/protected");

      expect(screen.getByText("Protected Content")).toBeInTheDocument();
    });

    it("子コンポーネントを正しくレンダリングする", () => {
      renderWithRouter("/protected");

      expect(screen.queryByText("Login Page")).not.toBeInTheDocument();
      expect(screen.getByText("Protected Content")).toBeInTheDocument();
    });
  });

  describe("Property 2: AuthGuard Redirect Behavior", () => {
    it("未認証ユーザーは/authへリダイレクトされる", () => {
      // 未認証状態に設定
      mockUseSupabaseAuth.mockReturnValue({
        user: null,
        session: null,
        profile: null,
        loading: false,
        signUp: vi.fn(),
        signIn: vi.fn(),
        signInWithGoogle: vi.fn(),
        signOut: vi.fn(),
        updateProfile: vi.fn(),
        refreshProfile: vi.fn(),
        deleteAccount: vi.fn(),
        resendConfirmationEmail: vi.fn(),
        resetPassword: vi.fn(),
      });

      renderWithRouter("/protected");

      expect(screen.getByText("Login Page")).toBeInTheDocument();
      expect(screen.queryByText("Protected Content")).not.toBeInTheDocument();
    });

    it("ローディング中は何も表示しない", () => {
      mockUseSupabaseAuth.mockReturnValue({
        user: null,
        session: null,
        profile: null,
        loading: true,
        signUp: vi.fn(),
        signIn: vi.fn(),
        signInWithGoogle: vi.fn(),
        signOut: vi.fn(),
        updateProfile: vi.fn(),
        refreshProfile: vi.fn(),
        deleteAccount: vi.fn(),
        resendConfirmationEmail: vi.fn(),
        resetPassword: vi.fn(),
      });

      renderWithRouter("/protected");

      expect(screen.queryByText("Login Page")).not.toBeInTheDocument();
      expect(screen.queryByText("Protected Content")).not.toBeInTheDocument();
    });
  });
});
