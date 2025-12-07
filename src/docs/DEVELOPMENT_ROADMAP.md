# Novel - 開発ロードマップ

## 📋 目次
1. [バックエンド開発方針](#バックエンド開発方針)
2. [環境構築手順](#環境構築手順)
3. [Convex実装ガイド](#convex実装ガイド)
4. [Stripe実装ガイド](#stripe実装ガイド)
5. [メール送信実装ガイド](#メール送信実装ガイド)
6. [Vercelデプロイガイド](#vercelデプロイガイド)
7. [セキュリティ対策](#セキュリティ対策)
8. [コード品質改善計画](#コード品質改善計画)
9. [テスト戦略](#テスト戦略)
10. [運用・監視計画](#運用監視計画)

---

## バックエンド開発方針

### アーキテクチャ概要

```
┌─────────────────────────────────────────────────┐
│                 ユーザー（ブラウザ）                │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│          Next.js 14 (App Router)                │
│          Hosted on Vercel                       │
│  ┌──────────────────────────────────────────┐   │
│  │  Pages (SSR/CSR)                         │   │
│  │  - LandingPage                           │   │
│  │  - MainApp                               │   │
│  │  - AuthPage                              │   │
│  │  - PricingPage                           │   │
│  └──────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────┐   │
│  │  Components                              │   │
│  │  - features/ (domain logic)              │   │
│  │  - ui/ (reusable components)             │   │
│  └──────────────────────────────────────────┘   │
└────────┬────────────────────────────┬───────────┘
         │                            │
         ▼                            ▼
┌─────────────────────┐    ┌─────────────────────┐
│   Convex (BaaS)     │    │   Stripe            │
│  ┌───────────────┐  │    │  ┌───────────────┐  │
│  │ Database      │  │    │  │ Checkout      │  │
│  │ - users       │  │    │  │ Subscriptions │  │
│  │ - projects    │  │    │  │ Webhooks      │  │
│  │ - hobbits     │  │    │  │ Customer      │  │
│  │ - designs     │  │    │  │ Portal        │  │
│  │ - novels      │  │    │  └───────────────┘  │
│  └───────────────┘  │    └─────────────────────┘
│  ┌───────────────┐  │
│  │ Auth          │  │    ┌─────────────────────┐
│  │ - Email/Pass  │  │    │   Resend (Email)    │
│  │ - Sessions    │  │    │  ┌───────────────┐  │
│  └───────────────┘  │    │  │ Welcome       │  │
│  ┌───────────────┐  │    │  │ Password Reset│  │
│  │ Functions     │  │    │  │ Subscription  │  │
│  │ - Mutations   │  │    │  │ Notifications │  │
│  │ - Queries     │  │    │  └───────────────┘  │
│  │ - Actions     │  │    └─────────────────────┘
│  └───────────────┘  │
└─────────────────────┘
```

### データフロー

```
【新規登録フロー】
User → AuthPage → Convex Auth → Create User → Welcome Email (Resend)

【タスク作成フロー】
User → HobbitForm → Convex Mutation → Database → UI Update (Realtime)

【タスク完了フロー】
User → Complete Hobbit → Convex Mutation → Create Novel → Update UI

【決済フロー】
User → PricingPage → Stripe Checkout → Payment → Webhook 
  → Convex Action → Update User Subscription → Success Email
```

---

## 環境構築手順

### 1. Convexセットアップ

#### ステップ1: Convexアカウント作成
```bash
# 公式サイトでアカウント作成
https://www.convex.dev/

# GitHubでサインアップ推奨
```

#### ステップ2: Convexプロジェクト作成
```bash
# Convex CLIインストール
npm install -g convex

# プロジェクトにConvexを追加
npx convex dev

# 対話形式で設定
# - Create a new project? Yes
# - Project name: novel-app
# - Region: US East (または最寄り)
```

#### ステップ3: 環境変数設定
```bash
# .env.local に追加
NEXT_PUBLIC_CONVEX_URL=https://xxxxx.convex.cloud
CONVEX_DEPLOYMENT=dev:xxxxx
```

#### ステップ4: Convexディレクトリ構造
```
/convex
├── schema.ts           # データベーススキーマ定義
├── auth.config.ts      # 認証設定
├── _generated/         # 自動生成ファイル
├── functions/
│   ├── users.ts        # ユーザー関連
│   ├── projects.ts     # プロジェクト関連
│   ├── hobbits.ts      # Hobbit関連
│   ├── designs.ts      # Design関連
│   ├── novels.ts       # Novel関連
│   └── subscriptions.ts # サブスクリプション関連
├── lib/
│   ├── validators.ts   # バリデーション関数
│   └── utils.ts        # ユーティリティ関数
└── http.ts             # HTTP Actions（Stripe Webhook等）
```

### 2. Stripeセットアップ

#### ステップ1: Stripeアカウント作成
```bash
# 公式サイトでアカウント作成
https://dashboard.stripe.com/register

# メールアドレスで登録
# 法人情報は後で入力可能（個人事業主OK）
```

#### ステップ2: APIキー取得
```bash
# Stripe Dashboard > Developers > API keys

# テストモードで以下を取得:
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
STRIPE_SECRET_KEY=sk_test_xxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxx（Webhook設定後）
```

#### ステップ3: 商品作成
```bash
# Stripe Dashboard > Products > Add product

【サブスクリプション】
- Name: Novel 月額プラン
- Price: ¥200 / month
- Billing period: Monthly
- Price ID: price_xxxxx（後で使用）

【買い切り】
- Name: Novel 買い切りプラン
- Price: ¥3,500
- One-time payment
- Price ID: price_yyyyy（後で使用）
```

#### ステップ4: Webhook設定
```bash
# Stripe Dashboard > Developers > Webhooks > Add endpoint

Endpoint URL: https://your-app.vercel.app/api/webhooks/stripe
Events to send:
  - checkout.session.completed
  - customer.subscription.created
  - customer.subscription.updated
  - customer.subscription.deleted
  - invoice.payment_succeeded
  - invoice.payment_failed
```

### 3. Resend（メール送信）セットアップ

#### ステップ1: Resendアカウント作成
```bash
# 公式サイトでアカウント作成
https://resend.com/signup

# GitHubでサインアップ推奨
```

#### ステップ2: APIキー取得
```bash
# Resend Dashboard > API Keys > Create API Key

RESEND_API_KEY=re_xxxxx
```

#### ステップ3: ドメイン設定（オプション）
```bash
# 独自ドメインを使う場合
# Resend Dashboard > Domains > Add Domain

# DNS設定が必要（Vercelと連携）
# 初期は resend.dev ドメインで送信可能
```

#### ステップ4: メールテンプレート作成
```tsx
// /emails/welcome.tsx
import { Html, Button, Text } from '@react-email/components';

export default function WelcomeEmail({ name }: { name: string }) {
  return (
    <Html>
      <Text>こんにちは、{name}さん！</Text>
      <Text>Novelへようこそ🎉</Text>
      <Button href="https://your-app.com/app">
        今すぐはじめる
      </Button>
    </Html>
  );
}
```

### 4. Vercelデプロイセットアップ

#### ステップ1: Vercelアカウント作成
```bash
# 公式サイトでアカウント作成
https://vercel.com/signup

# GitHubアカウントで連携推奨
```

#### ステップ2: プロジェクトインポート
```bash
# GitHub リポジトリと連携
# Vercel Dashboard > New Project > Import Git Repository

# Framework Preset: Next.js
# Root Directory: ./
# Build Command: npm run build
# Output Directory: .next
```

#### ステップ3: 環境変数設定
```bash
# Vercel Dashboard > Settings > Environment Variables

【Production】
NEXT_PUBLIC_CONVEX_URL=https://xxxxx.convex.cloud
CONVEX_DEPLOYMENT=prod:xxxxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxx
STRIPE_SECRET_KEY=sk_live_xxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxx
RESEND_API_KEY=re_xxxxx

【Preview】
（テスト用のキーを設定）

【Development】
（ローカルの.env.localと同じ）
```

#### ステップ4: ドメイン設定（オプション）
```bash
# Vercel Dashboard > Settings > Domains

# 独自ドメインを追加
# DNS設定が必要
```

---

## Convex実装ガイド

### 1. スキーマ定義

```typescript
// convex/schema.ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    email: v.string(),
    name: v.string(),
    subscriptionType: v.union(
      v.literal("trial"),
      v.literal("monthly"),
      v.literal("lifetime"),
      v.literal("none")
    ),
    subscriptionStatus: v.union(
      v.literal("active"),
      v.literal("canceled"),
      v.literal("expired")
    ),
    trialEndsAt: v.optional(v.number()),
    subscriptionEndsAt: v.optional(v.number()),
    stripeCustomerId: v.optional(v.string()),
    stripeSubscriptionId: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_email", ["email"])
    .index("by_stripe_customer", ["stripeCustomerId"]),

  projects: defineTable({
    userId: v.id("users"),
    name: v.string(),
    description: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_user_and_created", ["userId", "createdAt"]),

  hobbits: defineTable({
    projectId: v.id("projects"),
    userId: v.id("users"),
    title: v.string(),
    description: v.optional(v.string()),
    quadrant: v.union(
      v.literal("design"),
      v.literal("action"),
      v.literal("hold"),
      v.literal("leave")
    ),
    position: v.object({
      x: v.number(),
      y: v.number(),
    }),
    completed: v.boolean(),
    completedAt: v.optional(v.number()),
    novelId: v.optional(v.id("novels")),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_project", ["projectId"])
    .index("by_user", ["userId"])
    .index("by_project_and_quadrant", ["projectId", "quadrant"]),

  designs: defineTable({
    projectId: v.id("projects"),
    userId: v.id("users"),
    title: v.string(),
    description: v.optional(v.string()),
    principles: v.object({
      time: v.boolean(),
      health: v.boolean(),
      people: v.boolean(),
      longevity: v.boolean(),
    }),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_project", ["projectId"])
    .index("by_user", ["userId"]),

  novels: defineTable({
    projectId: v.id("projects"),
    userId: v.id("users"),
    hobbitId: v.id("hobbits"),
    content: v.string(),
    labels: v.array(
      v.union(
        v.literal("achievement"),
        v.literal("insight"),
        v.literal("analysis"),
        v.literal("gratitude"),
        v.literal("improvement"),
        v.literal("record")
      )
    ),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_project", ["projectId"])
    .index("by_user", ["userId"])
    .index("by_hobbit", ["hobbitId"]),
});
```

### 2. 認証設定

```typescript
// convex/auth.config.ts
import { Password } from "@convex-dev/auth/providers/Password";
import { defineAuth } from "@convex-dev/auth/server";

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

### 3. CRUD操作実装例

```typescript
// convex/functions/projects.ts
import { mutation, query } from "../_generated/server";
import { v } from "convex/values";

// プロジェクト一覧取得
export const list = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Unauthorized");

    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", identity.email))
      .first();

    if (!user) throw new Error("User not found");

    return await ctx.db
      .query("projects")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .order("desc")
      .collect();
  },
});

// プロジェクト作成
export const create = mutation({
  args: {
    name: v.string(),
    description: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Unauthorized");

    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", identity.email))
      .first();

    if (!user) throw new Error("User not found");

    const now = Date.now();
    
    return await ctx.db.insert("projects", {
      userId: user._id,
      name: args.name,
      description: args.description,
      createdAt: now,
      updatedAt: now,
    });
  },
});

// プロジェクト更新
export const update = mutation({
  args: {
    id: v.id("projects"),
    name: v.string(),
    description: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Unauthorized");

    const project = await ctx.db.get(args.id);
    if (!project) throw new Error("Project not found");

    // 権限チェック
    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", identity.email))
      .first();

    if (!user || project.userId !== user._id) {
      throw new Error("Forbidden");
    }

    await ctx.db.patch(args.id, {
      name: args.name,
      description: args.description,
      updatedAt: Date.now(),
    });
  },
});

// プロジェクト削除
export const remove = mutation({
  args: {
    id: v.id("projects"),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Unauthorized");

    const project = await ctx.db.get(args.id);
    if (!project) throw new Error("Project not found");

    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", identity.email))
      .first();

    if (!user || project.userId !== user._id) {
      throw new Error("Forbidden");
    }

    // 関連データも削除
    const hobbits = await ctx.db
      .query("hobbits")
      .withIndex("by_project", (q) => q.eq("projectId", args.id))
      .collect();

    for (const hobbit of hobbits) {
      await ctx.db.delete(hobbit._id);
    }

    const designs = await ctx.db
      .query("designs")
      .withIndex("by_project", (q) => q.eq("projectId", args.id))
      .collect();

    for (const design of designs) {
      await ctx.db.delete(design._id);
    }

    const novels = await ctx.db
      .query("novels")
      .withIndex("by_project", (q) => q.eq("projectId", args.id))
      .collect();

    for (const novel of novels) {
      await ctx.db.delete(novel._id);
    }

    await ctx.db.delete(args.id);
  },
});
```

### 4. フロントエンドからの呼び出し

```typescript
// components/features/project/ProjectList.tsx
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";

export function ProjectList() {
  const projects = useQuery(api.functions.projects.list);
  const createProject = useMutation(api.functions.projects.create);

  const handleCreate = async (name: string) => {
    await createProject({ name });
  };

  if (projects === undefined) return <div>Loading...</div>;

  return (
    <div>
      {projects.map((project) => (
        <div key={project._id}>{project.name}</div>
      ))}
    </div>
  );
}
```

---

## Stripe実装ガイド

### 1. Stripe Checkout実装

```typescript
// app/api/create-checkout-session/route.ts
import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-11-20.acacia",
});

export async function POST(request: Request) {
  try {
    const { priceId, userId, email } = await request.json();

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: priceId.includes("monthly") ? "subscription" : "payment",
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing`,
      customer_email: email,
      client_reference_id: userId,
      metadata: {
        userId,
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Error creating checkout session:", error);
    return NextResponse.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
```

### 2. Webhook処理

```typescript
// app/api/webhooks/stripe/route.ts
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import Stripe from "stripe";
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-11-20.acacia",
});

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export async function POST(request: Request) {
  const body = await request.text();
  const signature = headers().get("stripe-signature")!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (error) {
    console.error("Webhook signature verification failed:", error);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        await handleCheckoutCompleted(session);
        break;
      }

      case "customer.subscription.updated": {
        const subscription = event.data.object as Stripe.Subscription;
        await handleSubscriptionUpdated(subscription);
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        await handleSubscriptionDeleted(subscription);
        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;
        await handlePaymentFailed(invoice);
        break;
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Error processing webhook:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}

async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  const userId = session.metadata?.userId;
  if (!userId) return;

  const isSubscription = session.mode === "subscription";

  await convex.mutation(api.functions.subscriptions.updateSubscription, {
    userId,
    subscriptionType: isSubscription ? "monthly" : "lifetime",
    subscriptionStatus: "active",
    stripeCustomerId: session.customer as string,
    stripeSubscriptionId: isSubscription ? (session.subscription as string) : undefined,
  });

  // メール送信
  // await sendPurchaseConfirmationEmail(session.customer_email);
}

async function handleSubscriptionUpdated(subscription: Stripe.Subscription) {
  const userId = subscription.metadata?.userId;
  if (!userId) return;

  await convex.mutation(api.functions.subscriptions.updateSubscription, {
    userId,
    subscriptionStatus: subscription.status === "active" ? "active" : "canceled",
  });
}

async function handleSubscriptionDeleted(subscription: Stripe.Subscription) {
  const userId = subscription.metadata?.userId;
  if (!userId) return;

  await convex.mutation(api.functions.subscriptions.updateSubscription, {
    userId,
    subscriptionStatus: "expired",
  });
}

async function handlePaymentFailed(invoice: Stripe.Invoice) {
  // 支払い失敗通知メール送信
  // await sendPaymentFailedEmail(invoice.customer_email);
}
```

### 3. Customer Portal（サブスク管理）

```typescript
// app/api/create-portal-session/route.ts
import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-11-20.acacia",
});

export async function POST(request: Request) {
  try {
    const { customerId } = await request.json();

    const session = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: `${process.env.NEXT_PUBLIC_APP_URL}/settings`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Error creating portal session:", error);
    return NextResponse.json(
      { error: "Failed to create portal session" },
      { status: 500 }
    );
  }
}
```

---

## メール送信実装ガイド

### 1. Resend設定

```typescript
// lib/email.ts
import { Resend } from "resend";
import WelcomeEmail from "@/emails/welcome";
import PasswordResetEmail from "@/emails/password-reset";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendWelcomeEmail(to: string, name: string) {
  try {
    const { data, error } = await resend.emails.send({
      from: "Novel <noreply@novel-app.com>",
      to: [to],
      subject: "Novelへようこそ🎉",
      react: WelcomeEmail({ name }),
    });

    if (error) {
      console.error("Failed to send welcome email:", error);
      return { success: false, error };
    }

    return { success: true, data };
  } catch (error) {
    console.error("Failed to send welcome email:", error);
    return { success: false, error };
  }
}

export async function sendPasswordResetEmail(
  to: string,
  resetToken: string
) {
  try {
    const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL}/reset-password?token=${resetToken}`;

    const { data, error } = await resend.emails.send({
      from: "Novel <noreply@novel-app.com>",
      to: [to],
      subject: "パスワードリセットのご案内",
      react: PasswordResetEmail({ resetUrl }),
    });

    if (error) {
      console.error("Failed to send password reset email:", error);
      return { success: false, error };
    }

    return { success: true, data };
  } catch (error) {
    console.error("Failed to send password reset email:", error);
    return { success: false, error };
  }
}

export async function sendTrialEndingEmail(to: string, name: string, daysLeft: number) {
  // トライアル終了通知
}

export async function sendSubscriptionConfirmationEmail(to: string, plan: string) {
  // サブスク開始通知
}

export async function sendPaymentFailedEmail(to: string) {
  // 支払い失敗通知
}
```

### 2. React Emailテンプレート

```tsx
// emails/welcome.tsx
import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Button,
  Hr,
} from "@react-email/components";

interface WelcomeEmailProps {
  name: string;
}

export default function WelcomeEmail({ name }: WelcomeEmailProps) {
  return (
    <Html>
      <Head />
      <Body style={main}>
        <Container style={container}>
          <Section style={box}>
            <Text style={heading}>Novelへようこそ🎉</Text>
            <Text style={paragraph}>
              こんにちは、{name}さん！
            </Text>
            <Text style={paragraph}>
              Novelへの登録、ありがとうございます。
              <br />
              「"理想"になりたい」を、一緒に応援します。
            </Text>
            <Text style={paragraph}>
              まずは2ヶ月間、無料でお試しください。
            </Text>
            <Button style={button} href={`${process.env.NEXT_PUBLIC_APP_URL}/app`}>
              今すぐはじめる
            </Button>
            <Hr style={hr} />
            <Text style={footer}>
              このメールに心当たりがない場合は、無視してください。
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const main = {
  backgroundColor: "#f6f9fc",
  fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif',
};

const container = {
  margin: "0 auto",
  padding: "20px 0 48px",
  maxWidth: "560px",
};

const box = {
  padding: "32px",
  backgroundColor: "#ffffff",
  borderRadius: "12px",
};

const heading = {
  fontSize: "24px",
  fontWeight: "bold",
  textAlign: "center" as const,
  margin: "0 0 24px",
};

const paragraph = {
  fontSize: "16px",
  lineHeight: "26px",
  margin: "0 0 16px",
};

const button = {
  backgroundColor: "#8b5cf6",
  borderRadius: "8px",
  color: "#fff",
  fontSize: "16px",
  fontWeight: "bold",
  textDecoration: "none",
  textAlign: "center" as const,
  display: "block",
  padding: "12px",
  margin: "24px 0",
};

const hr = {
  borderColor: "#e6ebf1",
  margin: "32px 0",
};

const footer = {
  color: "#8898aa",
  fontSize: "12px",
  lineHeight: "16px",
};
```

---

## Vercelデプロイガイド

### 1. デプロイ前チェックリスト

- [ ] 環境変数が全て設定されている
- [ ] ビルドエラーがない（`npm run build`）
- [ ] TypeScriptエラーがない（`npm run type-check`）
- [ ] Convexが本番モードに設定されている
- [ ] Stripeがテストモードに設定されている（初期）
- [ ] .gitignoreが適切に設定されている

```bash
# .gitignore
node_modules/
.next/
.env*.local
.convex/
dist/
```

### 2. デプロイコマンド

```bash
# Vercel CLIを使う場合
npm install -g vercel
vercel login
vercel --prod

# GitHubプッシュで自動デプロイ（推奨）
git add .
git commit -m "feat: initial deploy"
git push origin main
```

### 3. デプロイ後の確認

```bash
# 確認項目
✅ サイトが表示される
✅ 認証が動作する
✅ データベース操作が動作する
✅ Stripe決済ページに遷移できる
✅ メール送信が動作する（テスト）
✅ エラーログがない
```

### 4. カスタムドメイン設定

```bash
# Vercel Dashboard > Settings > Domains

1. ドメインを追加
   - novel-app.com

2. DNS設定
   - Aレコード: 76.76.21.21
   - CNAMEレコード: cname.vercel-dns.com

3. SSL証明書自動発行（数分〜数時間）

4. HTTPSリダイレクト設定
```

---

## セキュリティ対策

### 1. CSRF対策

```typescript
// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // CSRFトークン検証
  if (request.method !== "GET" && request.method !== "HEAD") {
    const csrfToken = request.headers.get("x-csrf-token");
    const cookieToken = request.cookies.get("csrf-token")?.value;

    if (!csrfToken || csrfToken !== cookieToken) {
      return NextResponse.json(
        { error: "Invalid CSRF token" },
        { status: 403 }
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/api/:path*",
};
```

### 2. レート制限

```typescript
// lib/rate-limit.ts
import { LRUCache } from "lru-cache";

type Options = {
  uniqueTokenPerInterval?: number;
  interval?: number;
};

export function rateLimit(options?: Options) {
  const tokenCache = new LRUCache({
    max: options?.uniqueTokenPerInterval || 500,
    ttl: options?.interval || 60000,
  });

  return {
    check: (limit: number, token: string) =>
      new Promise<void>((resolve, reject) => {
        const tokenCount = (tokenCache.get(token) as number[]) || [0];
        if (tokenCount[0] === 0) {
          tokenCache.set(token, tokenCount);
        }
        tokenCount[0] += 1;

        const currentUsage = tokenCount[0];
        const isRateLimited = currentUsage >= limit;

        return isRateLimited ? reject() : resolve();
      }),
  };
}

// 使用例
const limiter = rateLimit({
  interval: 60 * 1000, // 60秒
  uniqueTokenPerInterval: 500,
});

export default async function handler(req: NextRequest) {
  try {
    await limiter.check(10, req.ip ?? "anonymous"); // 10回/分
  } catch {
    return NextResponse.json(
      { error: "Rate limit exceeded" },
      { status: 429 }
    );
  }

  // 処理続行...
}
```

### 3. 入力サニタイゼーション

```typescript
// lib/validators.ts
import { z } from "zod";

export const emailSchema = z.string().email("無効なメールアドレスです");

export const passwordSchema = z
  .string()
  .min(8, "パスワードは8文字以上である必要があります")
  .regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
    "パスワードには大文字、小文字、数字を含める必要があります"
  );

export const projectSchema = z.object({
  name: z.string().min(1, "プロジェクト名を入力してください").max(100),
  description: z.string().max(500).optional(),
});

export const hobbitSchema = z.object({
  title: z.string().min(1, "タイトルを入力してください").max(200),
  description: z.string().max(1000).optional(),
  quadrant: z.enum(["design", "action", "hold", "leave"]),
});

// 使用例
export function validateInput<T>(schema: z.ZodSchema<T>, data: unknown): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(result.error.errors[0].message);
  }
  return result.data;
}
```

### 4. XSS対策

```typescript
// lib/sanitize.ts
import DOMPurify from "isomorphic-dompurify";

export function sanitizeHtml(dirty: string): string {
  return DOMPurify.sanitize(dirty, {
    ALLOWED_TAGS: ["b", "i", "em", "strong", "a", "p", "br"],
    ALLOWED_ATTR: ["href"],
  });
}

// 使用例
const userInput = "<script>alert('XSS')</script><p>安全なテキスト</p>";
const safe = sanitizeHtml(userInput); // "<p>安全なテキスト</p>"
```

### 5. 環境変数の管理

```bash
# .env.example（リポジトリにコミット）
NEXT_PUBLIC_CONVEX_URL=
CONVEX_DEPLOYMENT=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
RESEND_API_KEY=
NEXT_PUBLIC_APP_URL=

# .env.local（ローカル開発用・gitignore）
NEXT_PUBLIC_CONVEX_URL=https://xxxxx.convex.cloud
CONVEX_DEPLOYMENT=dev:xxxxx
# ...実際の値

# Vercel（本番環境）
# Dashboard > Settings > Environment Variables で設定
```

---

## コード品質改善計画

### 1. 現状の課題

#### ファイル構成
```
現状:
/components
  /features
    /project
      ProjectCard.tsx        (100行)
      ProjectDetail.tsx      (250行) ← 肥大化
      ProjectForm.tsx        (150行)
      ProjectList.tsx        (200行) ← 肥大化

改善案:
/components
  /features
    /project
      /components
        ProjectCard.tsx
        ProjectHeader.tsx      ← 分割
        ProjectActions.tsx     ← 分割
        ProjectStats.tsx       ← 分割
        ProjectForm.tsx
      /hooks
        useProject.ts          ← ロジック分離
        useProjectMutations.ts
      /utils
        projectHelpers.ts      ← ユーティリティ
      ProjectDetail.tsx        (50行に削減)
      ProjectList.tsx          (80行に削減)
```

#### 型定義の統一
```typescript
// types/index.ts に集約
export type Project = {
  _id: Id<"projects">;
  userId: Id<"users">;
  name: string;
  description?: string;
  createdAt: number;
  updatedAt: number;
};

export type Hobbit = {
  // ...
};

// 各ファイルで import
import type { Project, Hobbit } from "@/types";
```

#### 定数の集約
```typescript
// constants/index.ts
export * from "./quadrants";
export * from "./labels";
export * from "./routes";
export * from "./errors";

// constants/routes.ts
export const ROUTES = {
  HOME: "/",
  APP: "/app",
  AUTH: "/auth",
  PRICING: "/pricing",
  SETTINGS: "/settings",
} as const;

// constants/errors.ts
export const ERROR_MESSAGES = {
  UNAUTHORIZED: "ログインが必要です",
  NOT_FOUND: "データが見つかりません",
  FORBIDDEN: "権限がありません",
} as const;
```

### 2. ESLint設定

```javascript
// .eslintrc.js
module.exports = {
  extends: [
    "next/core-web-vitals",
    "plugin:@typescript-eslint/recommended",
    "prettier",
  ],
  rules: {
    "@typescript-eslint/no-unused-vars": "error",
    "@typescript-eslint/no-explicit-any": "error",
    "react-hooks/rules-of-hooks": "error",
    "react-hooks/exhaustive-deps": "warn",
    "no-console": ["warn", { allow: ["warn", "error"] }],
  },
};
```

### 3. Prettier設定

```json
// .prettierrc
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": false,
  "printWidth": 80,
  "tabWidth": 2,
  "useTabs": false
}
```

### 4. カスタムフック化

```typescript
// hooks/useProjects.ts
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { toast } from "sonner";

export function useProjects() {
  const projects = useQuery(api.functions.projects.list);
  const createProject = useMutation(api.functions.projects.create);
  const updateProject = useMutation(api.functions.projects.update);
  const deleteProject = useMutation(api.functions.projects.remove);

  const handleCreate = async (name: string, description?: string) => {
    try {
      await createProject({ name, description });
      toast.success("プロジェクトを作成しました");
    } catch (error) {
      toast.error("プロジェクトの作成に失敗しました");
      console.error(error);
    }
  };

  const handleUpdate = async (
    id: Id<"projects">,
    name: string,
    description?: string
  ) => {
    try {
      await updateProject({ id, name, description });
      toast.success("プロジェクトを更新しました");
    } catch (error) {
      toast.error("プロジェクトの更新に失敗しました");
      console.error(error);
    }
  };

  const handleDelete = async (id: Id<"projects">) => {
    try {
      await deleteProject({ id });
      toast.success("プロジェクトを削除しました");
    } catch (error) {
      toast.error("プロジェクトの削除に失敗しました");
      console.error(error);
    }
  };

  return {
    projects,
    createProject: handleCreate,
    updateProject: handleUpdate,
    deleteProject: handleDelete,
  };
}
```

### 5. エラーハンドリングの統一

```typescript
// lib/error-handler.ts
import { toast } from "sonner";

export class AppError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode: number = 500
  ) {
    super(message);
    this.name = "AppError";
  }
}

export function handleError(error: unknown) {
  if (error instanceof AppError) {
    toast.error(error.message);
    console.error(`[${error.code}]`, error.message);
  } else if (error instanceof Error) {
    toast.error("エラーが発生しました");
    console.error(error.message);
  } else {
    toast.error("予期しないエラーが発生しました");
    console.error(error);
  }
}

// 使用例
try {
  await someAsyncFunction();
} catch (error) {
  handleError(error);
}
```

---

## テスト戦略

### 1. テストツール選定

```bash
# ユニットテスト
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom

# E2Eテスト
npm install --save-dev playwright @playwright/test
```

### 2. テストファイル構成

```
/tests
  /unit
    /components
      ProjectCard.test.tsx
      HobbitCard.test.tsx
    /hooks
      useProjects.test.ts
    /utils
      validators.test.ts
  /integration
    /api
      projects.test.ts
      stripe-webhook.test.ts
  /e2e
    auth.spec.ts
    project-crud.spec.ts
    hobbit-drag-drop.spec.ts
    checkout.spec.ts
```

### 3. ユニットテスト例

```typescript
// tests/unit/components/ProjectCard.test.tsx
import { render, screen } from "@testing-library/react";
import { ProjectCard } from "@/components/features/project/ProjectCard";
import { expect, test } from "vitest";

test("ProjectCard displays project name", () => {
  const project = {
    _id: "123" as any,
    userId: "456" as any,
    name: "Test Project",
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };

  render(<ProjectCard project={project} />);
  
  expect(screen.getByText("Test Project")).toBeInTheDocument();
});
```

### 4. E2Eテスト例

```typescript
// tests/e2e/auth.spec.ts
import { test, expect } from "@playwright/test";

test("user can sign up", async ({ page }) => {
  await page.goto("http://localhost:3000/auth");

  await page.click('button:has-text("新規登録")');
  
  await page.fill('input[name="email"]', "test@example.com");
  await page.fill('input[name="password"]', "Password123");
  await page.fill('input[name="name"]', "Test User");
  
  await page.click('button:has-text("登録する")');
  
  await expect(page).toHaveURL("http://localhost:3000/app");
});
```

---

## 運用・監視計画

### 1. ログ管理

```typescript
// lib/logger.ts
export const logger = {
  info: (message: string, meta?: any) => {
    console.log(`[INFO] ${message}`, meta);
    // 本番環境では外部ログサービスに送信（例: Sentry, LogRocket）
  },
  error: (message: string, error?: any) => {
    console.error(`[ERROR] ${message}`, error);
    // 本番環境ではエラートラッキング
  },
  warn: (message: string, meta?: any) => {
    console.warn(`[WARN] ${message}`, meta);
  },
};
```

### 2. エラートラッキング（Sentry）

```bash
npm install @sentry/nextjs
```

```typescript
// sentry.client.config.ts
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
});
```

### 3. アナリティクス（Vercel Analytics）

```bash
npm install @vercel/analytics
```

```typescript
// app/layout.tsx
import { Analytics } from "@vercel/analytics/react";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### 4. パフォーマンス監視

```typescript
// lib/performance.ts
export function measurePerformance(name: string, fn: () => void) {
  const start = performance.now();
  fn();
  const end = performance.now();
  const duration = end - start;
  
  console.log(`[PERF] ${name}: ${duration.toFixed(2)}ms`);
  
  // 閾値を超えたら警告
  if (duration > 1000) {
    console.warn(`[PERF] Slow operation detected: ${name}`);
  }
}
```

---

## 次のステップ（優先順位順）

### Week 1: バックエンド基盤構築
- [ ] Convexセットアップ
- [ ] スキーマ定義
- [ ] 認証実装（Convex Auth）
- [ ] 基本的なCRUD操作実装

### Week 2: 決済・メール機能
- [ ] Stripe連携（テストモード）
- [ ] Checkout実装
- [ ] Webhook処理
- [ ] Resendセットアップ
- [ ] メールテンプレート作成

### Week 3: デプロイ・セキュリティ
- [ ] Vercelデプロイ
- [ ] 環境変数設定
- [ ] セキュリティ対策実装
- [ ] エラーハンドリング統一

### Week 4: テスト・最適化
- [ ] ユニットテスト作成
- [ ] E2Eテスト作成
- [ ] パフォーマンス最適化
- [ ] ベータ版リリース

---

**最終更新日: 2025年12月7日**
