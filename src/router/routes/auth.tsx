import {
  EmailSentScreen,
  ForgotPasswordScreen,
  LinkErrorScreen,
  LoginScreen,
  PasswordChangedScreen,
  ResetPasswordScreen,
  SignupScreen,
} from "@/features/auth/screens";
import { AuthLayout } from "@/layouts";
import { Navigate } from "react-router";
import type { AppRouteObject } from "./types";

/**
 * 認証ルート
 * 各画面を独立したルートとして定義
 */
export const authRoutes: AppRouteObject[] = [
  {
    element: <AuthLayout />,
    children: [
      // メイン認証画面
      { path: "/auth/login", element: <LoginScreen /> },
      { path: "/auth/signup", element: <SignupScreen /> },

      // パスワードリセットフロー
      { path: "/auth/forgot-password", element: <ForgotPasswordScreen /> },
      { path: "/auth/reset-password", element: <ResetPasswordScreen /> },

      // 確認画面
      { path: "/auth/email-sent", element: <EmailSentScreen /> },
      { path: "/auth/password-changed", element: <PasswordChangedScreen /> },
      { path: "/auth/link-error", element: <LinkErrorScreen /> },

      // 後方互換: /auth → /auth/login
      { path: "/auth", element: <Navigate to="/auth/login" replace /> },
    ],
  },
];
