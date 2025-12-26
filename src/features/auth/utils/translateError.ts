/**
 * Supabaseエラーメッセージを日本語に変換
 */
export const translateAuthError = (error: unknown): string => {
  if (!(error instanceof Error)) {
    return "エラーが発生しました";
  }

  const message = error.message.toLowerCase();

  if (message.includes("invalid login credentials")) {
    return "メールアドレスまたはパスワードが正しくありません";
  }
  if (message.includes("email not confirmed")) {
    return "メールアドレスの確認が完了していません";
  }
  if (message.includes("user already registered")) {
    return "このメールアドレスは既に登録されています";
  }
  if (message.includes("password should be at least")) {
    return "パスワードは8文字以上で入力してください";
  }
  if (message.includes("invalid email")) {
    return "有効なメールアドレスを入力してください";
  }
  if (message.includes("network")) {
    return "ネットワークエラーが発生しました";
  }

  return error.message;
};
