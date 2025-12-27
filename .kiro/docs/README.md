# 📚 開発者ドキュメント

このプロジェクトの開発に必要な情報をまとめたドキュメントです。

---

## 🗺️ ドキュメント構成

```
.kiro/docs/
├── README.md              ← 今ここ（目次・クイックスタート）
├── architecture-guide.md  ← 設計思想・全体像
├── api-reference.md       ← 関数・フック一覧
├── auth-guide.md          ← 認証システムの設計と使い方
├── swr-supabase-guide.md  ← SWR・楽観的更新の詳細
└── supabase-auth-deadlock-guide.md ← 認証の注意点（デッドロック）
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
| スタイリング   | Tailwind CSS                   |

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

// モーダル管理
const { openModals, openModal, closeModal } = useModalManager();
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

## 🔄 データ更新の基本パターン

```typescript
// 楽観的更新の基本形
const updateHobbit = async (id: string, updates: Partial<Hobbit>) => {
  await mutate(
    async (current) => {
      const success = await hobbitApi.update(id, updates);
      if (!success) return current;  // 失敗時は元に戻す
      return current?.map(h => h.id === id ? { ...h, ...updates } : h);
    },
    {
      optimisticData: hobbits.map(h => h.id === id ? { ...h, ...updates } : h),
      rollbackOnError: true,
      revalidate: false,
    }
  );
};
```

**詳細は** → [swr-supabase-guide.md](./swr-supabase-guide.md)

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

---

## 🔗 各ドキュメントの詳細

### [architecture-guide.md](./architecture-guide.md)

- 技術スタック比較（Next.js/Aspida経験者向け）
- データフローの全体像
- フックの種類と配置場所
- 状態管理の使い分け
- よくある疑問（Q&A）

### [api-reference.md](./api-reference.md)

- 全データフック（useProjects, useHobbits, useDesigns, useNovels）
- 全UIフック（useAction, useDesignView, useDraggable等）
- API層（hobbitApi, designApi等）
- ドメイン関数
- 型定義

### [auth-guide.md](./auth-guide.md)

- 認証アーキテクチャ（状態と操作の分離）
- useSupabaseAuth の使い方
- authApi / profileApi の使い方
- 画面での実装例
- 他のフックとの比較
- AuthContext の内部動作

### [swr-supabase-guide.md](./swr-supabase-guide.md)

- SWRの基本構文
- Supabase APIの使い方
- 楽観的更新の詳細解説
- mutateのオプション
- よくある間違い
- CRUD別コード例

### [supabase-auth-deadlock-guide.md](./supabase-auth-deadlock-guide.md)

- 問題の概要（リロードでハング）
- 前提知識（StrictMode, useEffect, RLS等）
- 原因（デッドロック）
- 解決方法（setTimeout）
- デバッグの進め方
