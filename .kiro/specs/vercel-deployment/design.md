# Design Document

## Overview

Novel AppをVercelにデプロイするための技術設計。React + Vite
SPAをVercelでホスティングし、Supabaseをバックエンドとして使用する構成。

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Internet                              │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Custom Domain                             │
│                  (novelapp.com など)                         │
│                         │                                    │
│                    DNS (Vercel)                              │
│                    SSL/TLS 自動                              │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      Vercel Edge                             │
│  ┌─────────────────────────────────────────────────────┐    │
│  │              Static File Serving                     │    │
│  │         (build/ フォルダの配信)                      │    │
│  └─────────────────────────────────────────────────────┘    │
│  ┌─────────────────────────────────────────────────────┐    │
│  │              SPA Routing (vercel.json)               │    │
│  │         全パス → index.html へリライト               │    │
│  └─────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    React SPA (Client)                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │ React Router │  │   Zustand    │  │     SWR      │       │
│  │  (Routing)   │  │   (State)    │  │  (Fetching)  │       │
│  └──────────────┘  └──────────────┘  └──────────────┘       │
│                              │                               │
│                    Supabase Client                           │
│                              │                               │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      Supabase                                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │     Auth     │  │   Database   │  │   Storage    │       │
│  │  (認証/JWT)  │  │ (PostgreSQL) │  │  (ファイル)  │       │
│  └──────────────┘  └──────────────┘  └──────────────┘       │
│                              │                               │
│                    Row Level Security                        │
│                              │                               │
└─────────────────────────────────────────────────────────────┘
```

## Components

### 1. Vercel Configuration

**vercel.json**

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }],
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }]
    }
  ]
}
```

- SPAルーティング: 全パスを`index.html`にリライト
- キャッシュ: 静的アセットに長期キャッシュ設定

### 2. Environment Variables

**開発環境 (.env)**

```
VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_ANON_KEY=xxx
```

**本番環境 (Vercel Dashboard)**

- `VITE_SUPABASE_URL`: 本番Supabase URL
- `VITE_SUPABASE_ANON_KEY`: 本番Anon Key

### 3. Build Configuration

**Vite設定 (既存)**

- Output: `build/`
- Target: `esnext`
- React SWC plugin

**Vercel自動検出**

- Framework: Vite
- Build Command: `npm run build`
- Output Directory: `build`

### 4. Supabase Production Setup

**本番プロジェクト作成手順**

1. Supabase Dashboardで新規プロジェクト作成
2. `supabase/schema.sql`をSQL Editorで実行
3. Authentication設定
   - Email/Password有効化
   - Site URL設定: `https://your-domain.com`
   - Redirect URLs追加: `https://your-domain.com/**`

**RLSポリシー**

- 既存の`schema.sql`にRLSポリシー定義済み
- ユーザーは自分のデータのみアクセス可能

## Data Flow

### 認証フロー

```
User → Vercel → React App → Supabase Auth
                    ↓
              JWT Token取得
                    ↓
              LocalStorage保存
                    ↓
              API呼び出し時にJWT付与
```

### データ取得フロー

```
React Component
      ↓
SWR (キャッシュ/再検証)
      ↓
Supabase Client
      ↓
PostgreSQL (RLS適用)
      ↓
Response → SWR Cache → Component
```

## Security Considerations

### 環境変数

- `.env`は`.gitignore`に含まれている ✓
- 本番環境変数はVercel Dashboardで管理
- `VITE_`プレフィックスの変数のみクライアントに公開

### Supabase Security

- Anon Keyは公開可能（RLSで保護）
- Service Role Keyは絶対に公開しない
- RLSポリシーで行レベルアクセス制御

### HTTPS

- Vercelが自動でSSL証明書を発行・更新
- カスタムドメインも自動HTTPS化

## Deployment Strategy

### 自動デプロイ

1. GitHubリポジトリをVercelに接続
2. `main`ブランチへのプッシュで自動デプロイ
3. PRごとにプレビューデプロイ生成

### 環境分離

| 環境       | ブランチ | Supabase         | URL             |
| ---------- | -------- | ---------------- | --------------- |
| Production | main     | 本番プロジェクト | your-domain.com |
| Preview    | PR       | 開発プロジェクト | xxx.vercel.app  |

## Monitoring

### Vercel Analytics (オプション)

- Web Vitals監視
- ページビュー追跡

### Supabase Dashboard

- データベース使用量
- 認証ログ
- API呼び出し数
