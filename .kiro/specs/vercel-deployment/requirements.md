# Requirements Document

## Introduction

Novel
AppをVercelにデプロイし、カスタムドメインで公開するための設計・設定要件を定義する。Supabaseの本番環境設定、環境変数管理、ドメイン取得・設定を含む。

## Glossary

- **Vercel**: フロントエンドアプリケーションのホスティングプラットフォーム
- **Supabase**: PostgreSQLベースのBaaS（Backend as a Service）
- **Novel_App**: 本プロジェクトのタスク管理・目標達成アプリケーション
- **Environment_Variables**: 環境ごとに異なる設定値を管理する変数

## Requirements

### Requirement 1: Vercel デプロイ設定

**User Story:** As a 開発者, I want to VercelでアプリをデプロイしたいI, so that 本番環境でユーザーがアクセスできる。

#### Acceptance Criteria

1. THE Novel_App SHALL Vercelにデプロイ可能な設定を持つ
2. WHEN GitHubリポジトリにプッシュされた時, THE Vercel SHALL 自動的にビルド・デプロイを実行する
3. THE Build_Process SHALL `vite build` コマンドで正常に完了する
4. THE Output_Directory SHALL `build` フォルダを指定する

### Requirement 2: 環境変数管理

**User Story:** As a 開発者, I want to 環境変数を安全に管理したい, so that APIキーなどの機密情報を保護できる。

#### Acceptance Criteria

1. THE Vercel_Project SHALL 環境変数 `VITE_SUPABASE_URL` を設定する
2. THE Vercel_Project SHALL 環境変数 `VITE_SUPABASE_ANON_KEY` を設定する
3. THE .env_File SHALL .gitignore に含まれ、リポジトリにコミットされない
4. WHEN 本番環境にデプロイされた時, THE Novel_App SHALL Vercelの環境変数を使用する

### Requirement 3: Supabase 本番環境設定

**User Story:** As a 開発者, I want to Supabaseの本番環境を設定したい, so that 本番データを安全に管理できる。

#### Acceptance Criteria

1. THE Supabase_Project SHALL 本番用プロジェクトを作成する
2. THE Supabase_Project SHALL RLS（Row Level Security）を有効にする
3. THE Supabase_Project SHALL 認証プロバイダー（Email/Password）を設定する
4. WHEN カスタムドメインを設定した時, THE Supabase_Auth SHALL リダイレクトURLを更新する

### Requirement 4: カスタムドメイン設定

**User Story:** As a プロダクトオーナー, I want to カスタムドメインでアクセスしたい, so
that ブランディングを確立できる。

#### Acceptance Criteria

1. THE Vercel_Project SHALL カスタムドメインを設定できる
2. THE DNS_Settings SHALL Vercelが提供するレコードを設定する
3. THE SSL_Certificate SHALL 自動的に発行・更新される
4. WHEN ユーザーがカスタムドメインにアクセスした時, THE Novel_App SHALL 正常に表示される

### Requirement 5: SPA ルーティング対応

**User Story:** As a ユーザー, I want to どのURLでもアプリにアクセスしたい, so
that ブックマークやリロードが正常に動作する。

#### Acceptance Criteria

1. THE Vercel_Config SHALL SPAのルーティングをサポートする
2. WHEN 存在しないパスにアクセスした時, THE Server SHALL index.html を返す
3. THE React_Router SHALL クライアントサイドでルーティングを処理する

---

## 費用見積もり

### ドメイン費用（年間）

| ドメイン      | 初年度   | 更新費用 | 備考                                     |
| ------------- | -------- | -------- | ---------------------------------------- |
| novel.com     | 取得不可 | -        | 既に取得済み（プレミアム価格の可能性大） |
| novel.app     | $15-20   | $20-25   | .appは比較的高め                         |
| novel.io      | $50-60   | $60-70   | .ioは高価格帯                            |
| novelapp.com  | $7-12    | $15-20   | 取得可能性高い                           |
| getnovel.com  | $7-12    | $15-20   | 取得可能性高い                           |
| mynovel.app   | $15-20   | $20-25   | 取得可能性高い                           |
| novel-app.com | $7-12    | $15-20   | ハイフン付き                             |

**推奨**: `novelapp.com` または `getnovel.com`（コスパ良好）

### Vercel 費用

| プラン        | 月額     | 含まれる機能                      |
| ------------- | -------- | --------------------------------- |
| Hobby（無料） | $0       | 100GB帯域、個人利用、商用利用不可 |
| Pro           | $20/user | 1TB帯域、商用利用可、チーム機能   |

**推奨**: 個人プロジェクトなら Hobby（無料）で開始

### Supabase 費用

| プラン | 月額 | 含まれる機能                               |
| ------ | ---- | ------------------------------------------ |
| Free   | $0   | 500MB DB、5GB帯域、1週間非アクティブで停止 |
| Pro    | $25  | 8GB DB、250GB帯域、停止なし                |

**推奨**: 開発・テストは Free、本番運用は Pro

### 合計費用見積もり（年間）

| 項目     | 最小構成   | 推奨構成        |
| -------- | ---------- | --------------- |
| ドメイン | $12        | $20             |
| Vercel   | $0         | $0-240          |
| Supabase | $0         | $300            |
| **合計** | **$12/年** | **$320-560/年** |

---

## 変更が必要な設定

### 1. Supabase設定

- 本番用プロジェクト作成
- 認証リダイレクトURL更新
- RLSポリシー確認

### 2. 環境変数

- `.env.example` ファイル作成
- Vercel環境変数設定

### 3. Vercel設定

- `vercel.json` 作成（SPAルーティング）
- ビルド設定確認

### 4. コード変更

- 環境変数の参照確認
- 本番用エラーハンドリング
