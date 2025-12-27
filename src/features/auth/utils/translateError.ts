/**
 * Supabaseエラーメッセージと日本語訳のマッピング
 */
const ERROR_TRANSLATIONS: Record<string, string> = {
  "invalid login credentials":
    "メールアドレスまたはパスワードが正しくありません",
  "email not confirmed": "メールアドレスの確認が完了していません",
  "user already registered": "このメールアドレスは既に登録されています",
  "password should be at least": "パスワードは8文字以上で入力してください",
  "invalid email": "有効なメールアドレスを入力してください",
  network: "ネットワークエラーが発生しました",
};

/**
 * Supabaseエラーメッセージを日本語に変換
 */
export const translateAuthError = (error: unknown): string => {
  if (!(error instanceof Error)) {
    return "エラーが発生しました";
  }

  const message = error.message.toLowerCase();

  for (const [key, translation] of Object.entries(ERROR_TRANSLATIONS)) {
    if (message.includes(key)) {
      return translation;
    }
  }

  return error.message;
};
