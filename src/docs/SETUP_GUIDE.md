# Novel - セットアップガイド

## 🚀 クイックスタート（5分でローカル起動）

```bash
# 1. リポジトリクローン
git clone <your-repo-url>
cd novel-app

# 2. 依存関係インストール
npm install

# 3. 環境変数設定
cp .env.example .env.local
# .env.local を編集（後述）

# 4. 開発サーバー起動
npm run dev
```

ブラウザで http://localhost:3000 を開く

---

## 📦 必要なアカウント・サービス

### 必須（ベータ版公開まで）

- [x] **GitHub**（コード管理）
- [x] **Convex**（バックエンド・データベース）
- [x] **Vercel**（ホスティング）
- [x] **Stripe**（決済）※テストモード
- [x] **Resend**（メール送信）

### オプション（有料化・本番運用時）

- [ ] **独自ドメイン**（Google Domains、お名前.com等）
- [ ] **Sentry**（エラートラッキング）
- [ ] **Vercel Pro**（チーム機能・分析）

---

## 🔧 詳細セットアップ手順

### ステップ1: Convexセットアップ

#### 1-1. アカウント作成

```bash
# Convex公式サイト
https://www.convex.dev/

# GitHubアカウントでサインアップ（推奨）
```

#### 1-2. Convex CLIインストール

```bash
npm install -g convex
```

#### 1-3. プロジェクト初期化

```bash
# プロジェクトルートで実行
npx convex dev

# 対話形式で以下を選択:
? Create a new project? (Y/n) Y
? Project name: novel-app
? Region: US East (または最寄りのリージョン)
```

#### 1-4. 環境変数取得

```bash
# コマンド実行後、以下が表示される:
✔ Convex URL: https://xxxxx.convex.cloud
✔ Deployment: dev:xxxxx

# これらを .env.local にコピー:
NEXT_PUBLIC_CONVEX_URL=https://xxxxx.convex.cloud
CONVEX_DEPLOYMENT=dev:xxxxx
```

#### 1-5. Convexディレクトリ作成

```bash
mkdir -p convex/functions
touch convex/schema.ts
touch convex/auth.config.ts
```

#### 1-6. スキーマ定義

```typescript
// convex/schema.ts
import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  users: defineTable({
    email: v.string(),
    name: v.string(),
    subscriptionType: v.union(
      v.literal('trial'),
      v.literal('monthly'),
      v.literal('lifetime'),
      v.literal('none')
    ),
    subscriptionStatus: v.union(v.literal('active'), v.literal('canceled'), v.literal('expired')),
    trialEndsAt: v.optional(v.number()),
    subscriptionEndsAt: v.optional(v.number()),
    stripeCustomerId: v.optional(v.string()),
    stripeSubscriptionId: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index('by_email', ['email']),

  projects: defineTable({
    userId: v.id('users'),
    name: v.string(),
    description: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index('by_user', ['userId']),

  // 他のテーブルも同様に定義...
});
```

#### 1-7. 認証設定

```bash
# Convex Auth パッケージインストール
npm install @convex-dev/auth @auth/core
```

```typescript
// convex/auth.config.ts
import { Password } from '@convex-dev/auth/providers/Password';
import { defineAuth } from '@convex-dev/auth/server';

export default defineAuth({
  providers: [
    Password({
      profile(params) {
        return {
          email: params.email as string,
          name: params.name as string,
        };
      },
    }),
  ],
});
```

#### 1-8. Convexダッシュボードで確認

```bash
# ブラウザで開く
https://dashboard.convex.dev/

# プロジェクトを選択 > Data タブ
# テーブルが作成されているか確認
```

---

### ステップ2: Stripeセットアップ

#### 2-1. アカウント作成

```bash
https://dashboard.stripe.com/register

# メールアドレスで登録
# 法人情報は後で入力可能（個人事業主でもOK）
```

#### 2-2. テストモードに設定

```bash
# Stripe Dashboard 左上の「テストモード」トグルをON
```

#### 2-3. APIキー取得

```bash
# Stripe Dashboard > Developers > API keys

【Publishable key】
pk_test_xxxxx
→ NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY

【Secret key】
sk_test_xxxxx
→ STRIPE_SECRET_KEY
```

#### 2-4. 商品・料金作成

```bash
# Stripe Dashboard > Products > Create product

【商品1: サブスクリプション】
Name: Novel 月額プラン
Description: "理想"になりたいを応援するアプリ
Price: ¥200 / month
Recurring: Monthly
Currency: JPY

→ Price ID: price_xxxxx をメモ

【商品2: 買い切り】
Name: Novel 買い切りプラン
Description: 一度きりのお支払いで永久に利用可能
Price: ¥3,500
One-time: Yes
Currency: JPY

→ Price ID: price_yyyyy をメモ
```

#### 2-5. 環境変数に追加

```bash
# .env.local
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
STRIPE_SECRET_KEY=sk_test_xxxxx
STRIPE_PRICE_ID_MONTHLY=price_xxxxx
STRIPE_PRICE_ID_LIFETIME=price_yyyyy
```

#### 2-6. Webhook設定（デプロイ後）

```bash
# Vercelデプロイ後に実施
# Stripe Dashboard > Developers > Webhooks > Add endpoint

Endpoint URL: https://your-app.vercel.app/api/webhooks/stripe

Events to send:
✅ checkout.session.completed
✅ customer.subscription.created
✅ customer.subscription.updated
✅ customer.subscription.deleted
✅ invoice.payment_succeeded
✅ invoice.payment_failed

→ Webhook signing secret: whsec_xxxxx をメモ
→ STRIPE_WEBHOOK_SECRET に設定
```

---

### ステップ3: Resend（メール送信）セットアップ

#### 3-1. アカウント作成

```bash
https://resend.com/signup

# GitHubアカウントでサインアップ（推奨）
```

#### 3-2. APIキー作成

```bash
# Resend Dashboard > API Keys > Create API Key

Name: Novel App
Permission: Full Access

→ API Key: re_xxxxx をメモ
```

#### 3-3. 環境変数に追加

```bash
# .env.local
RESEND_API_KEY=re_xxxxx
```

#### 3-4. React Emailインストール

```bash
npm install resend react-email @react-email/components
```

#### 3-5. メールテンプレート作成

```bash
mkdir emails
touch emails/welcome.tsx
```

```tsx
// emails/welcome.tsx
import { Html, Text, Button } from '@react-email/components';

export default function WelcomeEmail({ name }: { name: string }) {
  return (
    <Html>
      <Text>こんにちは、{name}さん！</Text>
      <Text>Novelへようこそ🎉</Text>
      <Button href="https://your-app.com/app">今すぐはじめる</Button>
    </Html>
  );
}
```

#### 3-6. メール送信関数作成

```typescript
// lib/email.ts
import { Resend } from 'resend';
import WelcomeEmail from '@/emails/welcome';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendWelcomeEmail(to: string, name: string) {
  const { data, error } = await resend.emails.send({
    from: 'Novel <noreply@resend.dev>', // 独自ドメイン設定後は変更
    to: [to],
    subject: 'Novelへようこそ🎉',
    react: WelcomeEmail({ name }),
  });

  if (error) {
    console.error('Failed to send email:', error);
    return { success: false, error };
  }

  return { success: true, data };
}
```

#### 3-7. テスト送信

```bash
# Resend Dashboard > Emails > Send Test Email

To: your-email@example.com
Template: Welcome Email

→ 受信できればOK
```

---

### ステップ4: Vercelデプロイ

#### 4-1. GitHubリポジトリ作成

```bash
# GitHub で新規リポジトリ作成
https://github.com/new

Repository name: novel-app
Public or Private: Private（推奨）

# ローカルから push
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your-username/novel-app.git
git push -u origin main
```

#### 4-2. Vercelアカウント作成

```bash
https://vercel.com/signup

# GitHubアカウントでサインアップ（推奨）
```

#### 4-3. プロジェクトインポート

```bash
# Vercel Dashboard > New Project

1. Import Git Repository
   → GitHubリポジトリを選択（novel-app）

2. Configure Project
   Framework Preset: Next.js
   Root Directory: ./
   Build Command: npm run build (デフォルト)
   Output Directory: .next (デフォルト)
   Install Command: npm install (デフォルト)

3. Environment Variables（全て追加）
   NEXT_PUBLIC_CONVEX_URL
   CONVEX_DEPLOYMENT
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
   STRIPE_SECRET_KEY
   STRIPE_PRICE_ID_MONTHLY
   STRIPE_PRICE_ID_LIFETIME
   STRIPE_WEBHOOK_SECRET
   RESEND_API_KEY
   NEXT_PUBLIC_APP_URL (https://your-app.vercel.app)

4. Deploy ボタンをクリック
```

#### 4-4. デプロイ完了確認

```bash
# デプロイ完了後、URLが発行される
https://novel-app.vercel.app

# ブラウザで開いて動作確認
✅ トップページが表示される
✅ 認証ページが開く
✅ エラーが出ない
```

#### 4-5. Convexを本番モードに設定

```bash
# Convexダッシュボード
https://dashboard.convex.dev/

# プロジェクト選択 > Settings > Deployments
# 新しいデプロイメント作成: Production

# 本番用の環境変数を取得
NEXT_PUBLIC_CONVEX_URL=https://xxxxx.convex.cloud
CONVEX_DEPLOYMENT=prod:xxxxx

# Vercelの環境変数を更新（Production環境のみ）
```

#### 4-6. Webhook URLをStripeに設定

```bash
# Stripe Dashboard > Developers > Webhooks
# Endpoint URL: https://your-app.vercel.app/api/webhooks/stripe
```

---

### ステップ5: 独自ドメイン設定（オプション）

#### 5-1. ドメイン購入

```bash
# おすすめサービス:
- Google Domains (https://domains.google/)
- お名前.com (https://www.onamae.com/)
- Cloudflare (https://www.cloudflare.com/)

# 例: novel-app.com を購入
```

#### 5-2. Vercelにドメイン追加

```bash
# Vercel Dashboard > Project Settings > Domains
# Add Domain: novel-app.com

# DNS設定手順が表示される
```

#### 5-3. DNS設定

```bash
# ドメイン管理画面（Google Domains等）でDNS設定

【Aレコード】
Type: A
Name: @
Value: 76.76.21.21
TTL: 3600

【CNAMEレコード】
Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 3600
```

#### 5-4. SSL証明書発行

```bash
# Vercelが自動でSSL証明書を発行（数分〜数時間）
# HTTPSアクセスが可能になるまで待つ

https://novel-app.com
```

#### 5-5. Resendでドメイン認証

```bash
# Resend Dashboard > Domains > Add Domain
# Domain: novel-app.com

# DNS設定が表示される（TXTレコード・CNAMEレコード）
# ドメイン管理画面で設定

# 認証完了後、from アドレスを変更
from: "Novel <noreply@novel-app.com>"
```

---

## 🔐 環境変数一覧

### .env.local（ローカル開発）

```bash
# Convex
NEXT_PUBLIC_CONVEX_URL=https://xxxxx.convex.cloud
CONVEX_DEPLOYMENT=dev:xxxxx

# Stripe（テストモード）
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
STRIPE_SECRET_KEY=sk_test_xxxxx
STRIPE_PRICE_ID_MONTHLY=price_xxxxx
STRIPE_PRICE_ID_LIFETIME=price_yyyyy
STRIPE_WEBHOOK_SECRET=whsec_xxxxx

# Resend
RESEND_API_KEY=re_xxxxx

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Vercel Production

```bash
# Convex（本番）
NEXT_PUBLIC_CONVEX_URL=https://xxxxx.convex.cloud
CONVEX_DEPLOYMENT=prod:xxxxx

# Stripe（テストモード）※有料化前
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
STRIPE_SECRET_KEY=sk_test_xxxxx
STRIPE_PRICE_ID_MONTHLY=price_xxxxx
STRIPE_PRICE_ID_LIFETIME=price_yyyyy
STRIPE_WEBHOOK_SECRET=whsec_xxxxx

# Stripe（本番モード）※有料化後
# NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxx
# STRIPE_SECRET_KEY=sk_live_xxxxx
# STRIPE_WEBHOOK_SECRET=whsec_xxxxx

# Resend
RESEND_API_KEY=re_xxxxx

# App
NEXT_PUBLIC_APP_URL=https://novel-app.vercel.app
# または https://novel-app.com
```

---

## ✅ デプロイ前チェックリスト

### コード品質

- [ ] `npm run build` が成功する
- [ ] TypeScriptエラーがない
- [ ] ESLintエラーがない
- [ ] コンソールエラーがない

### 機能動作確認

- [ ] 新規登録ができる
- [ ] ログインができる
- [ ] プロジェクト作成ができる
- [ ] Hobbit作成・移動ができる
- [ ] Novel作成ができる
- [ ] ログアウトができる

### セキュリティ

- [ ] 環境変数が .gitignore に含まれている
- [ ] APIキーが公開されていない
- [ ] 認証が正常に動作する

### 外部サービス

- [ ] Convexが接続できる
- [ ] Stripeが接続できる（テストモード）
- [ ] Resendが接続できる

---

## 🐛 トラブルシューティング

### Convex接続エラー

```bash
Error: Failed to connect to Convex

【原因】
- NEXT_PUBLIC_CONVEX_URL が間違っている
- Convexプロジェクトが削除されている

【解決策】
1. .env.local を確認
2. Convexダッシュボードでプロジェクト確認
3. npx convex dev を再実行
```

### Stripeチェックアウトエラー

```bash
Error: Invalid API Key

【原因】
- STRIPE_SECRET_KEY が間違っている
- テストモード/本番モードが混在

【解決策】
1. Stripe Dashboard > Developers > API keys
2. テストモードになっているか確認
3. 正しいAPIキーをコピー
```

### メール送信エラー

```bash
Error: Resend API Error

【原因】
- RESEND_API_KEY が間違っている
- 送信上限に達している

【解決策】
1. Resend Dashboard > API Keys
2. 新しいAPIキーを作成
3. 無料枠の残数を確認（3,000通/月）
```

### Vercelデプロイエラー

```bash
Build failed

【原因】
- ビルドエラーがある
- 環境変数が設定されていない

【解決策】
1. ローカルで npm run build を実行
2. エラーを修正
3. Vercel Dashboard > Settings > Environment Variables
4. 全ての環境変数を設定
```

---

## 📚 参考資料

### 公式ドキュメント

- [Next.js Documentation](https://nextjs.org/docs)
- [Convex Documentation](https://docs.convex.dev/)
- [Stripe Documentation](https://stripe.com/docs)
- [Resend Documentation](https://resend.com/docs)
- [Vercel Documentation](https://vercel.com/docs)

### チュートリアル

- [Convex + Next.js クイックスタート](https://docs.convex.dev/quickstart/nextjs)
- [Stripe Checkout ガイド](https://stripe.com/docs/checkout/quickstart)
- [React Email 入門](https://react.email/docs/introduction)

### コミュニティ

- [Convex Discord](https://www.convex.dev/community)
- [Next.js Discord](https://nextjs.org/discord)

---

## 🎯 次のステップ

### ベータ版公開まで（2週間）

1. Week 1: バックエンド実装
   - Convex functions実装
   - 認証フロー実装
   - データCRUD実装

2. Week 2: 決済・メール実装
   - Stripe Checkout実装
   - Webhook処理実装
   - メール送信実装
   - デプロイ・テスト

### 有料化まで（1ヶ月）

1. ベータ版公開（無料）
2. ユーザーフィードバック収集
3. バグ修正・改善
4. Stripe本番モードに移行
5. 有料化開始

---

**最終更新日: 2025年12月7日**
