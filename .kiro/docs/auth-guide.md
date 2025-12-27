# 🔐 認証ガイド

## 目的

このプロジェクトの認証システムの設計と使い方を説明します。

## 前提

- Supabase Authを使用
- React Context + APIパターン
- 他のデータフック（useHobbits等）と同じパターンで統一

---

## アーキテクチャ

```
┌─────────────────────────────────────────────────────────────────┐
│  画面コンポーネント                                              │
│  （LoginScreen, SignupScreen, SettingsFeature）                 │
└─────────────────────────────────────────────────────────────────┘
        │                                    │
        │ 状態取得                            │ 操作実行
        ▼                                    ▼
┌─────────────────────┐            ┌─────────────────────┐
│  useSupabaseAuth    │            │  authApi / profileApi│
│  （状態のみ）        │            │  （操作のみ）        │
│  - user             │            │  - signIn           │
│  - session          │            │  - signUp           │
│  - profile          │            │  - signOut          │
│  - loading          │            │  - resetPassword    │
│  - setProfile       │            │  - deleteAccount    │
└─────────────────────┘            └─────────────────────┘
        │                                    │
        └────────────────┬───────────────────┘
                         ▼
              ┌─────────────────────┐
              │  Supabase Auth      │
              │  + users テーブル    │
              └─────────────────────┘
```

---

## ファイル構成

```
src/
├── api/
│   └── authApi.ts           # 認証API関数
│
├── contexts/
│   └── AuthContext.tsx      # 認証状態管理
│
├── features/auth/
│   ├── screens/
│   │   ├── LoginScreen.tsx
│   │   ├── SignupScreen.tsx
│   │   └── ForgotPasswordScreen.tsx
│   ├── schemas/
│   │   └── authSchema.ts    # zodスキーマ
│   └── utils/
│       └── translateError.ts
│
└── router/guards/
    └── AuthGuard.tsx        # 認証ガード
```

---

## 使い方

### 状態の取得

```typescript
import { useSupabaseAuth } from "@/contexts/AuthContext";

function MyComponent() {
  const { user, session, profile, loading, setProfile } = useSupabaseAuth();

  if (loading) return <Loading />;
  if (!user) return <Redirect to="/auth" />;

  return <div>Hello, {profile?.name}</div>;
}
```

### 認証操作の実行

```typescript
import { authApi } from "@/api/authApi";

// ログイン
await authApi.signIn(email, password);

// サインアップ
await authApi.signUp(email, password, name);

// Googleログイン
await authApi.signInWithGoogle();

// ログアウト
await authApi.signOut();

// パスワードリセット
await authApi.resetPassword(email);

// アカウント削除
const token = await authApi.getAccessToken(session?.access_token);
await authApi.deleteAccount(token);
```

### プロフィール操作

```typescript
import { profileApi } from "@/api/authApi";

// 取得
const profile = await profileApi.fetch(userId);

// 更新
await profileApi.update(userId, { name: "新しい名前" });

// 作成（初回ログイン時に自動実行される）
await profileApi.create(userId, email, name);
```

---

## 画面での実装例

### ログイン画面

```typescript
import { authApi } from "@/api/authApi";
import { useSupabaseAuth } from "@/contexts/AuthContext";

export function LoginScreen() {
  const { user, loading } = useSupabaseAuth();

  // 認証済みならリダイレクト
  useEffect(() => {
    if (user && !loading) goToApp();
  }, [user, loading]);

  const handleLogin = async (data: LoginFormData) => {
    try {
      await authApi.signIn(data.email, data.password);
      toast.success("ログインしました");
    } catch (error) {
      toast.error(translateAuthError(error));
    }
  };

  return <form onSubmit={form.handleSubmit(handleLogin)}>...</form>;
}
```

### 設定画面（プロフィール更新）

```typescript
import { profileApi } from "@/api/authApi";
import { useSupabaseAuth } from "@/contexts/AuthContext";

export function useSettings() {
  const { user, profile, setProfile } = useSupabaseAuth();

  const handleSave = async (data: { name: string }) => {
    await profileApi.update(user.id, { name: data.name });
    // ローカル状態も更新
    setProfile({ ...profile, name: data.name });
  };
}
```

---

## 他のフックとの比較

認証も他のデータフックと同じパターンで統一しています。

| フック      | 状態取得            | 操作実行    |
| ----------- | ------------------- | ----------- |
| useProjects | useSupabaseAuth     | projectApi  |
| useHobbits  | useSupabaseAuth     | hobbitApi   |
| **認証**    | **useSupabaseAuth** | **authApi** |

```typescript
// Hobbitの場合
const { user } = useSupabaseAuth();
await hobbitApi.create(hobbit);

// 認証の場合（同じパターン）
const { user } = useSupabaseAuth();
await authApi.signIn(email, password);
```

---

## AuthContext の内部動作

### 初期化フロー

```
1. AuthProvider マウント
2. onAuthStateChange 登録
3. Supabaseがセッション復元
4. onAuthStateChange コールバック発火
5. user, session を state に設定
6. setTimeout(0) でプロフィール取得（デッドロック回避）
7. profile を state に設定
8. loading = false
```

### なぜ setTimeout(0) が必要？

`onAuthStateChange` コールバック内で直接 Supabase 操作を行うとデッドロックが発生します。

```typescript
// ❌ デッドロック
onAuthStateChange(async (event, session) => {
  const profile = await supabase.from("users").select();
});

// ✅ OK
onAuthStateChange((event, session) => {
  setTimeout(async () => {
    const profile = await supabase.from("users").select();
  }, 0);
});
```

詳細は [supabase-auth-deadlock-guide.md](./supabase-auth-deadlock-guide.md) を参照。

---

## 型定義

```typescript
// authApi.ts
export type UserProfile = {
  id: string;
  email: string;
  name: string;
};

// AuthContext.tsx
type AuthContextType = {
  user: User | null;          // Supabase User
  session: Session | null;    // Supabase Session
  profile: UserProfile | null; // usersテーブルのデータ
  loading: boolean;
  setProfile: (profile: UserProfile | null) => void;
};
```

---

## 認証ガード

```typescript
// router/guards/AuthGuard.tsx
export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useSupabaseAuth();

  if (loading) return null;
  if (!user) return <Navigate to="/auth" replace />;

  return <>{children}</>;
}

// 使用例（routes/app.tsx）
{
  path: "/projects",
  element: (
    <AuthGuard>
      <ProjectFeature />
    </AuthGuard>
  ),
}
```

---

## エラーハンドリング

```typescript
// features/auth/utils/translateError.ts
export function translateAuthError(error: unknown): string {
  if (error instanceof AuthError) {
    switch (error.message) {
      case "Invalid login credentials":
        return "メールアドレスまたはパスワードが正しくありません";
      case "Email not confirmed":
        return "メールアドレスの確認が完了していません";
      // ...
    }
  }
  return "エラーが発生しました";
}
```

---

## フォームバリデーション

```typescript
// features/auth/schemas/authSchema.ts
import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("有効なメールアドレスを入力してください"),
  password: z.string().min(6, "パスワードは6文字以上で入力してください"),
});

export const signupSchema = loginSchema.extend({
  name: z.string().min(1, "名前を入力してください"),
});
```

---

## よくある質問

### Q: なぜ useAuth フックを作らないの？

他のフック（useHobbits等）と同じパターンに統一するため。状態は `useSupabaseAuth`、操作は `authApi` を直接使用します。

### Q: profile と user の違いは？

- `user`: Supabase Auth のユーザー情報（email, id, metadata等）
- `profile`: `users` テーブルのデータ（name等のアプリ固有情報）

### Q: ログアウト時に setProfile(null) が必要な理由は？

`onAuthStateChange`
でセッションが null になった時に profile も null にしていますが、ログアウト操作時は即座に UI を更新したいため、先に
`setProfile(null)` を呼びます。
