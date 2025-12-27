# Implementation Tasks

## Task 1: Supabaseパッケージインストール

**Requirements:** 1.1

**Depends on:** なし

**Instructions:**

1. `@supabase/supabase-js` パッケージをインストール
2. `.env` に環境変数を追加（テンプレート）

```bash
npm install @supabase/supabase-js
```

```env
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```

---

## Task 2: Supabaseクライアント作成

**Requirements:** 1.2, 1.3

**Depends on:** Task 1

**Instructions:**

1. `src/lib/supabase.ts` を作成
2. 環境変数からURL・キーを読み込み
3. 型付きクライアントをエクスポート

**ファイル:** `src/lib/supabase.ts`

---

## Task 3: データベース型定義作成

**Requirements:** 1.4, 2.1-2.5

**Depends on:** Task 1

**Instructions:**

1. `src/types/database.ts` を作成
2. design.md の TypeScript Types セクションを参照
3. 全テーブル（users, projects, hobbits, designs, novels）の型を定義

**ファイル:** `src/types/database.ts`

---

## Task 4: Auth Context作成

**Requirements:** 3.1-3.6

**Depends on:** Task 2

**Instructions:**

1. `src/lib/auth-context.tsx` を作成
2. AuthProvider コンポーネントを実装
3. useSupabaseAuth フックをエクスポート
4. signUp, signIn, signOut メソッドを実装
5. セッション自動更新を設定

**ファイル:** `src/lib/auth-context.tsx`

---

## Task 5: AuthProviderをアプリに統合

**Requirements:** 3.4, 3.5

**Depends on:** Task 4

**Instructions:**

1. `src/main.tsx` または `src/App.tsx` に AuthProvider を追加
2. アプリ全体をラップ

**ファイル:** `src/main.tsx` または `src/App.tsx`

---

## Task 6: useAuthフック更新

**Requirements:** 3.1-3.6

**Depends on:** Task 4

**Instructions:**

1. `src/features/auth/hooks/useAuth.ts` を更新
2. useSupabaseAuth を使用するように変更
3. 既存のフォームロジックは維持
4. signUp, signIn 呼び出しを実装

**ファイル:** `src/features/auth/hooks/useAuth.ts`

---

## Task 7: AuthGuard更新

**Requirements:** 5.1-5.4

**Depends on:** Task 4

**Instructions:**

1. `src/router/guards/AuthGuard.tsx` を更新
2. useSupabaseAuth を使用
3. loading 状態の表示を追加
4. 未認証時は /auth へリダイレクト

**ファイル:** `src/router/guards/AuthGuard.tsx`

---

## Task 8: Zustandストア拡張

**Requirements:** 4.9

**Depends on:** なし

**Instructions:**

1. `src/stores/appStore.ts` に setProjects, setHobbits, setDesigns, setNovels アクションを追加
2. 初期データを空配列に変更（Supabaseから取得するため）

**ファイル:** `src/stores/appStore.ts`

---

## Task 9: useProjectsフック作成

**Requirements:** 4.1, 4.2

**Depends on:** Task 2, Task 4, Task 8

**Instructions:**

1. `src/features/app/project/hooks/useProjects.ts` を作成または更新
2. Supabaseからプロジェクト取得
3. 楽観的更新でCRUD操作を実装
4. エラー時はロールバック

**ファイル:** `src/features/app/project/hooks/useProjects.ts`

---

## Task 10: useHobbitsフック作成

**Requirements:** 4.3, 4.4

**Depends on:** Task 2, Task 4, Task 8

**Instructions:**

1. `src/features/app/hobbit/hooks/useHobbits.ts` を作成または更新
2. project_id でフィルタリング
3. 楽観的更新でCRUD操作を実装

**ファイル:** `src/features/app/hobbit/hooks/useHobbits.ts`

---

## Task 11: useDesignsフック作成

**Requirements:** 4.5, 4.6

**Depends on:** Task 2, Task 4, Task 8

**Instructions:**

1. `src/features/app/design/hooks/useDesigns.ts` を作成または更新
2. hobbit_id でフィルタリング
3. 楽観的更新でCRUD操作を実装

**ファイル:** `src/features/app/design/hooks/useDesigns.ts`

---

## Task 12: useNovelsフック作成

**Requirements:** 4.7, 4.8

**Depends on:** Task 2, Task 4, Task 8

**Instructions:**

1. `src/features/app/novel/hooks/useNovels.ts` を作成または更新
2. hobbit_id でフィルタリング
3. 楽観的更新でCRUD操作を実装

**ファイル:** `src/features/app/novel/hooks/useNovels.ts`

---

## Task 13: エラーハンドリング実装

**Requirements:** 6.1-6.4

**Depends on:** Task 9-12

**Instructions:**

1. toast通知を各フックに追加（sonner使用）
2. エラー時のロールバック処理を確認
3. 開発モードでのコンソールログ出力

**ファイル:** 各データフック

---

## Task 14: Supabaseダッシュボード設定（手動）

**Requirements:** 2.1-2.8

**Depends on:** なし（並行作業可能）

**Instructions:**

1. Supabaseプロジェクトを作成
2. design.md の SQL スキーマを実行
3. design.md の RLS ポリシーを設定
4. 環境変数（URL, anon key）を取得

**手動作業:** Supabaseダッシュボードで実行

---

## Task 15: 動作確認

**Requirements:** 7.1-7.3

**Depends on:** Task 1-14

**Instructions:**

1. 認証フロー確認（サインアップ → ログイン → ログアウト）
2. データCRUD確認（プロジェクト → Hobbit → Design → Novel）
3. UIが変更されていないことを確認
4. エラーハンドリング確認

---

## タスク依存関係図

```
Task 1 (npm install)
    │
    ├── Task 2 (supabase.ts)
    │       │
    │       ├── Task 4 (auth-context.tsx)
    │       │       │
    │       │       ├── Task 5 (AuthProvider統合)
    │       │       ├── Task 6 (useAuth更新)
    │       │       ├── Task 7 (AuthGuard更新)
    │       │       │
    │       │       └── Task 9-12 (データフック)
    │       │               │
    │       │               └── Task 13 (エラーハンドリング)
    │       │
    │       └── Task 3 (database.ts)
    │
    └── Task 8 (Zustand拡張)

Task 14 (Supabase設定) ─── 並行作業可能

Task 15 (動作確認) ─── 全タスク完了後
```
