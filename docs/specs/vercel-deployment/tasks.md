# Implementation Tasks

## Task 1: プロジェクト設定ファイル作成

### Description

Vercelデプロイに必要な設定ファイルを作成する。

### Files to Create/Modify

- `vercel.json` (新規作成)
- `.env.example` (新規作成)

### Acceptance Criteria

- [ ] vercel.jsonでSPAルーティングが設定されている
- [ ] .env.exampleに必要な環境変数が記載されている

---

## Task 2: Supabase本番プロジェクト作成

### Description

Supabase Dashboardで本番用プロジェクトを作成し、スキーマを適用する。

### Steps

1. [ ] Supabase Dashboard (https://supabase.com/dashboard) にログイン
2. [ ] 「New Project」で本番プロジェクト作成
   - Name: `novel-app-production`
   - Region: Northeast Asia (Tokyo) 推奨
   - Database Password: 強力なパスワードを設定
3. [ ] SQL Editorで`supabase/schema.sql`を実行
4. [ ] Project Settings → API からURLとAnon Keyを取得

### Acceptance Criteria

- [ ] 本番プロジェクトが作成されている
- [ ] 全テーブルとRLSポリシーが適用されている
- [ ] URLとAnon Keyを取得している

---

## Task 3: Supabase認証設定

### Description

本番Supabaseプロジェクトの認証設定を行う。

### Steps

1. [ ] Authentication → Providers → Email を有効化
2. [ ] Authentication → URL Configuration
   - Site URL: `https://your-domain.com`
   - Redirect URLs: `https://your-domain.com/**`
3. [ ] (オプション) Email Templates をカスタマイズ

### Acceptance Criteria

- [ ] Email認証が有効化されている
- [ ] リダイレクトURLが設定されている

---

## Task 4: Vercelプロジェクト作成

### Description

VercelでプロジェクトをセットアップしGitHubリポジトリを接続する。

### Steps

1. [ ] Vercel (https://vercel.com) にログイン
2. [ ] 「Add New Project」をクリック
3. [ ] GitHubリポジトリをインポート
4. [ ] Framework Preset: Vite を選択
5. [ ] Build Settings確認
   - Build Command: `npm run build`
   - Output Directory: `build`
6. [ ] Environment Variables設定
   - `VITE_SUPABASE_URL`: 本番Supabase URL
   - `VITE_SUPABASE_ANON_KEY`: 本番Anon Key
7. [ ] 「Deploy」をクリック

### Acceptance Criteria

- [ ] Vercelプロジェクトが作成されている
- [ ] GitHubリポジトリが接続されている
- [ ] 環境変数が設定されている
- [ ] 初回デプロイが成功している

---

## Task 5: カスタムドメイン取得

### Description

カスタムドメインを取得する。

### Recommended Registrars

- Namecheap (https://namecheap.com)
- Google Domains (https://domains.google)
- Cloudflare Registrar (https://cloudflare.com)

### Steps

1. [ ] ドメイン名を決定（例: novelapp.com, getnovel.com）
2. [ ] 空き状況を確認
3. [ ] ドメインを購入
4. [ ] WHOIS情報を設定

### Acceptance Criteria

- [ ] ドメインが取得されている
- [ ] ドメイン管理画面にアクセスできる

---

## Task 6: カスタムドメイン設定

### Description

取得したドメインをVercelプロジェクトに設定する。

### Steps

1. [ ] Vercel Dashboard → Project → Settings → Domains
2. [ ] 「Add Domain」でドメインを追加
3. [ ] Vercelが提示するDNSレコードを確認
4. [ ] ドメインレジストラのDNS設定で以下を追加:
   - Type: `A` / Name: `@` / Value: `76.76.21.21`
   - Type: `CNAME` / Name: `www` / Value: `cname.vercel-dns.com`
5. [ ] DNS伝播を待つ（最大48時間、通常は数分〜数時間）
6. [ ] SSL証明書の自動発行を確認

### Acceptance Criteria

- [ ] カスタムドメインがVercelに追加されている
- [ ] DNSレコードが正しく設定されている
- [ ] SSL証明書が発行されている
- [ ] カスタムドメインでアプリにアクセスできる

---

## Task 7: Supabase認証URLの更新

### Description

カスタムドメイン設定後、Supabaseの認証URLを更新する。

### Steps

1. [ ] Supabase Dashboard → Authentication → URL Configuration
2. [ ] Site URL を更新: `https://your-domain.com`
3. [ ] Redirect URLs を更新: `https://your-domain.com/**`
4. [ ] 古いVercel URLのリダイレクトを削除（オプション）

### Acceptance Criteria

- [ ] Site URLがカスタムドメインに更新されている
- [ ] 認証フローが正常に動作する

---

## Task 8: 動作確認

### Description

本番環境での動作を確認する。

### Checklist

1. [ ] カスタムドメインでアプリが表示される
2. [ ] ユーザー登録ができる
3. [ ] ログイン/ログアウトができる
4. [ ] プロジェクト作成ができる
5. [ ] Hobbit作成・移動ができる
6. [ ] Design作成ができる
7. [ ] Novel作成ができる
8. [ ] ページリロードでルーティングが正常
9. [ ] ダークモードが正常に動作する

### Acceptance Criteria

- [ ] 全機能が本番環境で正常に動作する

---

## Summary

| Task                       | 所要時間目安 | 依存関係  |
| -------------------------- | ------------ | --------- |
| Task 1: 設定ファイル作成   | 5分          | なし      |
| Task 2: Supabase本番作成   | 10分         | なし      |
| Task 3: Supabase認証設定   | 5分          | Task 2    |
| Task 4: Vercelプロジェクト | 10分         | Task 1, 2 |
| Task 5: ドメイン取得       | 10分         | なし      |
| Task 6: ドメイン設定       | 10分〜48時間 | Task 4, 5 |
| Task 7: 認証URL更新        | 5分          | Task 6    |
| Task 8: 動作確認           | 15分         | Task 7    |

**合計**: 約1〜2時間（DNS伝播待ち除く）
