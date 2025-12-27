# 📚 開発者ドキュメント

このプロジェクトの開発に必要な情報をまとめたドキュメントです。

---

## 🗺️ ドキュメント構成

```
docs/
├── README.md                      ← 今ここ（目次・クイックスタート）
├── architecture-guide.md          ← 設計思想・全体像
├── api-reference.md               ← 関数・フック一覧
├── auth-guide.md                  ← 認証システムの設計と使い方
├── swr-supabase-guide.md          ← SWR・楽観的更新の詳細
├── supabase-auth-deadlock-guide.md← 認証の注意点（デッドロック）
├── THEME_IMPLEMENTATION.md        ← テーマ実装ガイド
├── lint-errors-guide.md           ← ESLintエラー対応
├── technical-notes/               ← 技術メモ
│   └── feedback-feature.md
├── specs/                         ← 機能仕様（完了済み）
│   ├── auth-refactoring/
│   ├── auth-reload-fix/
│   ├── feedback-email/
│   ├── hobbit-refactoring/
│   ├── react-matrix-canvas/
│   ├── supabase-migration/
│   └── vercel-deployment/
└── backlog/                       ← 完了済みタスク履歴
    ├── domain-consolidation.md
    └── rename-quadrant-to-hobbit-area.md
```

---

## 🚀 読む順番

| 順番 | ドキュメント                                                         | 内容                     | こんな時に読む                     |
| ---- | -------------------------------------------------------------------- | ------------------------ | ---------------------------------- |
| 1️⃣   | **このREADME**                                                       | 全体像・クイックスタート | 最初に                             |
| 2️⃣   | [architecture-guide.md](./architecture-guide.md)                     | 設計思想・データフロー   | 「なぜこう書くの？」と思った時     |
| 3️⃣   | [api-reference.md](./api-reference.md)                               | 関数・フック一覧         | 「どの関数使えばいい？」と思った時 |
| 4️⃣   | [auth-guide.md](./auth-guide.md)                                     | 認証システムの設計       | 認証機能を実装・修正する時         |
| 5️⃣   | [swr-supabase-guide.md](./swr-supabase-guide.md)                     | SWR・楽観的更新の詳細    | データ更新処理を書く時             |
| 6️⃣   | [supabase-auth-deadlock-guide.md](./supabase-auth-deadlock-guide.md) | 認証の注意点             | 認証周りで問題が起きた時           |
| 7️⃣   | [THEME_IMPLEMENTATION.md](./THEME_IMPLEMENTATION.md)                 | テーマ実装               | ダークモード・色を変更する時       |

---

## ⚡ クイックスタート

### このプロジェクトの技術スタック

| カテゴリ       | 技術                           |
| -------------- | ------------------------------ |
| フレームワーク | React + Vite (SPA)             |
| ルーティング   | React Router v7                |
| データ取得     | SWR + Supabase                 |
| 状態管理       | SWR（サーバー）+ Zustand（UI） |
| フォーム       | react-hook-form + zod          |
| スタイリング   | Tailwind CSS v4                |

---

## 🏗️ アーキテクチャ概要

### レイヤー構造

```
┌─────────────────────────────────────────────────────────────────┐
│  Component / Feature                                            │
│  （HobbitFeature, ActionFeature など）                          │
│  → UIの表示、ユーザー操作のハンドリング                          │
└─────────────────────────────────────────────────────────────────┘
                              │ 呼び出し
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│  データフック（SWR）                                             │
│  （useProjects, useHobbits, useDesigns, useNovels）             │
│  → データ取得・更新・キャッシュ管理・楽観的更新                   │
└─────────────────────────────────────────────────────────────────┘
                              │ 内部で呼び出し
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│  API層（Supabase）                                               │
│  （projectApi, hobbitApi, designApi, novelApi）                 │
│  → 実際のDB操作（SELECT, INSERT, UPDATE, DELETE）               │
└─────────────────────────────────────────────────────────────────┘
```

### ポイント

- **コンポーネントは直接APIを呼ばない** → 必ずデータフック経由
- **データフックはSWRでキャッシュ管理** → 楽観的更新でUX向上
- **API層はSupabaseのラッパー** → snake_case ↔ camelCase変換

---

## 📁 ディレクトリ構成

```
src/
├── features/           # 機能単位のモジュール
│   └── app/
│       ├── hobbit/
│       │   ├── HobbitFeature.tsx    # エントリーポイント
│       │   ├── components/          # UIコンポーネント
│       │   ├── hooks/
│       │   │   └── useHobbits.ts    # データフック（SWR）
│       │   └── domain.ts            # ビジネスロジック
│       ├── design/
│       ├── action/
│       └── novel/
│
├── api/                     # API関連
│   ├── supabase.ts          # Supabaseクライアント
│   └── supabaseApi.ts       # API関数
│
├── contexts/                # Reactコンテキスト
│   └── AuthContext.tsx      # 認証コンテキスト
│
├── lib/                     # ユーティリティ
│   └── swrConfig.tsx        # SWR設定
│
├── stores/
│   └── appStore.ts          # Zustand（UIステートのみ）
│
├── hooks/                   # 汎用フック
├── components/              # 共通コンポーネント
├── domain/                  # 共通ドメインロジック
└── types/                   # 型定義
```

---

## 🔑 よく使うフック

### データフック（CRUD操作）

```typescript
// プロジェクト
const { projects, createProject, updateProject, deleteProject } = useProjects();

// Hobbit（タスク）
const { hobbits, createHobbit, updateHobbit, deleteHobbit } = useHobbits(projectId);

// Design（設計）
const { designs, createDesign, updateDesign, deleteDesign } = useDesigns(hobbitId);

// Novel（振り返り）
const { novels, createNovel, updateNovel, deleteNovel } = useNovels(projectId);
```

### UIフック

```typescript
// グローバルUI状態
const { sidebarOpen, toggleSidebar } = useAppStore();

// ナビゲーション
const { goToApp, goToLogin, goBack } = useAppNavigation();

// テーマ
const { theme, toggleTheme, isDark } = useThemeContext();
```

---

## 📊 状態管理の使い分け

| 種類             | 技術            | 用途         | 例               |
| ---------------- | --------------- | ------------ | ---------------- |
| サーバーステート | SWR             | DBのデータ   | hobbits, designs |
| UIステート       | Zustand         | グローバルUI | sidebarOpen      |
| フォームステート | react-hook-form | フォーム入力 | useForm()        |
| ローカルステート | useState        | 一時的なUI   | isModalOpen      |

---

## ⚠️ 注意点

### onAuthStateChange内でSupabase操作しない

```typescript
// ❌ ダメ
onAuthStateChange(async (event, session) => {
  const profile = await supabase.from("users").select();  // デッドロック！
});

// ✅ OK
onAuthStateChange((event, session) => {
  setTimeout(async () => {
    const profile = await supabase.from("users").select();  // OK
  }, 0);
});
```

**詳細は** → [supabase-auth-deadlock-guide.md](./supabase-auth-deadlock-guide.md)
