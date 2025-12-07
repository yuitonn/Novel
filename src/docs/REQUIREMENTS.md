# Novel - 要件定義書

## プロジェクト概要

### コンセプト

**"理想"になりたいを応援するアプリ**

学生やフリーランス向けの目標達成支援・タスク管理ツール

### ターゲットユーザー

- 学生（高校生〜大学生）
- フリーランサー
- 自己実現を目指す個人

---

## 技術スタック

### フロントエンド

- **Framework**: Next.js 14+ (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS v4.0
- **UI Components**: shadcn/ui
- **アイコン**: lucide-react
- **アニメーション**: motion/react (Framer Motion)
- **状態管理**: React Hooks

### バックエンド

- **BaaS**: Convex
  - リアルタイムデータベース
  - 認証機能
  - サーバーレス関数

### 決済

- **決済プラットフォーム**: Stripe
  - Stripe Checkout（遷移型）
  - サブスクリプション管理
  - Webhook処理

### デプロイ・インフラ

- **ホスティング**: Vercel
- **ドメイン**: 未定
- **SSL**: 自動（Vercel提供）

### メール送信

- **候補1**: Resend（推奨）
  - Next.js/Vercelとの親和性が高い
  - 無料枠: 3,000通/月
  - React Email対応
- **候補2**: SendGrid
  - 無料枠: 100通/日
  - 実績豊富

---

## デザインシステム

### デザインコンセプト

**Excalidraw風の手書きっぽく可愛らしいデザイン**

### ビジュアル要素

- ✅ パステルカラーのグラデーション背景
- ✅ グラスモーフィズム（frosted glass effect）
- ✅ 大きな角丸（rounded-2xl, rounded-3xl）
- ✅ ふんわりシャドウ
- ✅ モダンで可愛いUI

### カラーパレット

- **Primary**: Purple-Pink グラデーション
- **Secondary**: Blue-Indigo グラデーション
- **Accent**: Pastel colors (pink, purple, blue, green, yellow, orange)
- **Background**: Gradient backgrounds with glass morphism

### タイポグラフィ

- **フォント**: システムフォント（sans-serif）
- **サイズ**: globals.cssで定義済み
- ⚠️ Tailwindのフォントサイズクラス（text-xl等）は使用しない

---

## 機能要件

### 1. 認証・ユーザー管理

#### 認証機能

- [x] 新規登録（メール + パスワード）
- [x] ログイン
- [x] ログアウト
- [ ] パスワードリセット（メール送信）
- [ ] メール認証

#### ユーザー設定

- [x] プロフィール編集（名前、メールアドレス）
- [x] パスワード変更
- [x] アカウント削除

### 2. プロジェクト管理（Projector）

#### 機能

- [x] プロジェクト作成
- [x] プロジェクト一覧表示
- [x] プロジェクト詳細表示
- [x] プロジェクト編集
- [x] プロジェクト削除
- [x] プロジェクト切り替え

#### データモデル

```typescript
type Project = {
  _id: Id<'projects'>;
  userId: Id<'users'>;
  name: string;
  description?: string;
  createdAt: number;
  updatedAt: number;
};
```

### 3. タスク管理（Hobbit）

#### 4象限マトリクス

- **Design**: 重要 × 緊急ではない（目標設計）
- **Action**: 重要 × 緊急（今やるべきこと）
- **Hold or Delete**: 重要ではない × 緊急ではない（保留・削除）
- **Leave or Action**: 重要ではない × 緊急（委任・実行）

#### 機能

- [x] Hobbit（タスク）作成
- [x] 4象限間のドラッグ&ドロップ移動
- [x] Hobbit編集
- [x] Hobbit削除（Novelと連動）
- [x] Hobbit完了（Action象限）
  - 完了時にNovel付与
- [x] Hobbit完了（Leave象限）
  - 「リリース完了」or「削除する」の選択モーダル

#### データモデル

```typescript
type Hobbit = {
  _id: Id<'hobbits'>;
  projectId: Id<'projects'>;
  userId: Id<'users'>;
  title: string;
  description?: string;
  quadrant: 'design' | 'action' | 'hold' | 'leave';
  position: { x: number; y: number };
  completed: boolean;
  completedAt?: number;
  novelId?: Id<'novels'>; // 完了時に紐づくNovel
  createdAt: number;
  updatedAt: number;
};
```

### 4. 目標設計（Design）

#### 4つの原則（トグル表示）

- 時間を大切にする
- 心と体を大切にする
- 人を大切にする
- 長く続ける

#### 機能

- [x] Design（目標）作成
- [x] Design一覧表示
- [x] Design詳細表示
- [x] Design編集
- [x] Design削除
- [x] 4つの原則のトグル機能

#### データモデル

```typescript
type Design = {
  _id: Id<'designs'>;
  projectId: Id<'projects'>;
  userId: Id<'users'>;
  title: string;
  description?: string;
  principles: {
    time: boolean;
    health: boolean;
    people: boolean;
    longevity: boolean;
  };
  createdAt: number;
  updatedAt: number;
};
```

### 5. 振り返り（Novel）

#### 6つのラベル

- 🎯 **達成** (achievement)
- 💡 **気づき** (insight)
- 📊 **分析** (analysis) ※旧「再考」
- 🙏 **感謝** (gratitude) ※旧「準備」
- 🔄 **改善** (improvement)
- 📝 **記録** (record)

#### 機能

- [x] Novel作成（Hobbit完了時に自動生成）
- [x] Novelにラベル付与（複数選択可能）
- [x] Novel一覧表示
- [x] Novel詳細表示
- [x] Novel編集
- [x] Novel削除
  - 削除時に紐づくHobbitも削除

#### データモデル

```typescript
type Novel = {
  _id: Id<'novels'>;
  projectId: Id<'projects'>;
  userId: Id<'users'>;
  hobbitId: Id<'hobbits'>;
  content: string;
  labels: NovelLabel[];
  createdAt: number;
  updatedAt: number;
};

type NovelLabel = 'achievement' | 'insight' | 'analysis' | 'gratitude' | 'improvement' | 'record';
```

### 6. 課金・サブスクリプション

#### 料金プラン

- **無料トライアル**: 2ヶ月（60日間）
- **サブスクリプション**: 月額200円
- **買い切り**: 3,500円（永久利用）

#### 決済方法

- **Stripe Checkout**
  - クレジットカード（Visa, Mastercard, JCB, AMEX）
  - Apple Pay / Google Pay（Stripe経由）
- **PayPay**（買い切りのみ・将来実装予定）

#### 機能

- [x] 料金プラン選択ページ
- [x] Stripe決済画面（モック）
- [x] PayPay決済画面（モック）
- [ ] Stripe本番連携
- [ ] サブスクリプション管理
- [ ] サブスクリプション解約
- [ ] 請求履歴表示
- [ ] トライアル期間の自動判定
- [ ] 支払い失敗時の処理

#### データモデル

```typescript
type User = {
  _id: Id<'users'>;
  email: string;
  name: string;
  subscriptionType: 'trial' | 'monthly' | 'lifetime' | 'none';
  subscriptionStatus: 'active' | 'canceled' | 'expired';
  trialEndsAt?: number;
  subscriptionEndsAt?: number;
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
  createdAt: number;
  updatedAt: number;
};
```

### 7. ランディングページ

#### セクション

- [x] Hero Section
- [x] Features Section（4つの主要機能）
- [x] Pricing Section
- [x] FAQ Section
- [x] CTA Section

#### デザイン

- [x] Discord風のモダンデザイン
- [x] アニメーション付きCTAボタン
- [x] レスポンシブ対応

### 8. 法務ページ

- [x] 利用規約ページ
- [x] プライバシーポリシーページ
- [x] 特定商取引法ページ（将来実装予定）

---

## 非機能要件

### セキュリティ

- [ ] HTTPS通信（Vercelで自動）
- [ ] パスワードのハッシュ化（Convex Authで自動）
- [ ] CSRF対策
- [ ] XSS対策
- [ ] SQL Injection対策（Convexは非SQL）
- [ ] 環境変数の適切な管理
- [ ] APIキーの秘匿化
- [ ] ユーザー入力のサニタイゼーション
- [ ] レート制限（Stripe Webhookなど）

### パフォーマンス

- [ ] 初回ロード時間 < 3秒
- [ ] ページ遷移時間 < 1秒
- [ ] 画像の最適化（Next.js Image最適化）
- [ ] コード分割（Dynamic Import）
- [ ] キャッシング戦略

### アクセシビリティ

- [ ] WCAG 2.1 AA準拠
- [ ] キーボードナビゲーション
- [ ] スクリーンリーダー対応
- [ ] カラーコントラスト比の確保
- [ ] フォーカス表示の明確化

### レスポンシブ対応

- [x] モバイル（320px〜）
- [x] タブレット（768px〜）
- [x] デスクトップ（1024px〜）
- [x] 大画面（1920px〜）

### ブラウザ対応

- Chrome（最新版）
- Safari（最新版）
- Firefox（最新版）
- Edge（最新版）

### 保守性・可読性

- [ ] TypeScriptの型安全性
- [ ] ESLint / Prettier設定
- [ ] コンポーネントの適切な分割
- [ ] 命名規則の統一
- [ ] コメントの適切な記述
- [ ] エラーハンドリングの統一
- [ ] ログ出力の標準化

---

## データベース設計（Convex）

### テーブル一覧

#### users

```typescript
{
  email: string;
  name: string;
  subscriptionType: "trial" | "monthly" | "lifetime" | "none";
  subscriptionStatus: "active" | "canceled" | "expired";
  trialEndsAt?: number;
  subscriptionEndsAt?: number;
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
  createdAt: number;
  updatedAt: number;
}
```

#### projects

```typescript
{
  userId: Id<"users">;
  name: string;
  description?: string;
  createdAt: number;
  updatedAt: number;
}
```

#### hobbits

```typescript
{
  projectId: Id<"projects">;
  userId: Id<"users">;
  title: string;
  description?: string;
  quadrant: "design" | "action" | "hold" | "leave";
  position: { x: number; y: number };
  completed: boolean;
  completedAt?: number;
  novelId?: Id<"novels">;
  createdAt: number;
  updatedAt: number;
}
```

#### designs

```typescript
{
  projectId: Id<"projects">;
  userId: Id<"users">;
  title: string;
  description?: string;
  principles: {
    time: boolean;
    health: boolean;
    people: boolean;
    longevity: boolean;
  };
  createdAt: number;
  updatedAt: number;
}
```

#### novels

```typescript
{
  projectId: Id<"projects">;
  userId: Id<"users">;
  hobbitId: Id<"hobbits">;
  content: string;
  labels: NovelLabel[];
  createdAt: number;
  updatedAt: number;
}
```

---

## 現状の実装状況

### ✅ 完了済み

- 基本的なUIコンポーネント
- 4象限マトリクスのドラッグ&ドロップ
- Action完了時のNovel付与
- Novel機能（6つのラベル）
- ランディングページ（Discord風デザイン）
- サイドバーのドロワーUI
- レスポンシブデザイン
- 料金プラン選択ページ
- Stripe決済画面（モック）
- PayPay決済画面（モック）
- 認証フロー（新規登録・ログイン）
- 利用規約・プライバシーポリシー
- ユーザー設定ページ
- サブスクリプション管理UI
- Leave象限の完了モーダル
- Novelラベル変更（再考→分析、準備→感謝）
- Novel削除機能
- プロジェクト削除機能
- Novel削除時のHobbit連動削除

### 🚧 未実装（フロントエンド）

- パスワードリセット機能
- メール認証機能
- エラーハンドリングの統一
- ローディング状態の統一
- トースト通知の統一

### 🚧 未実装（バックエンド）

- Convexのセットアップ・本番連携
- Stripe本番連携
- Webhook処理（Stripe）
- メール送信機能
- トライアル期間の自動判定
- サブスクリプション自動更新
- 支払い失敗時の処理

---

## 現状の課題

### 1. バックエンド未実装

- ❌ Convexが未セットアップ
- ❌ データの永続化ができていない
- ❌ 認証がモック状態

### 2. 決済機能が未完成

- ❌ Stripe本番環境未連携
- ❌ Webhook処理未実装
- ❌ サブスクリプション自動更新なし

### 3. メール機能なし

- ❌ パスワードリセットメール送信不可
- ❌ メール認証なし
- ❌ 決済完了通知なし

### 4. セキュリティ対策が不十分

- ❌ CSRF対策未実装
- ❌ レート制限なし
- ❌ 入力のサニタイゼーション不足

### 5. エラーハンドリングが不統一

- ❌ エラー表示がバラバラ
- ❌ ローディング状態が不統一
- ❌ エラーログが不足

### 6. テストがない

- ❌ ユニットテストなし
- ❌ E2Eテストなし
- ❌ 手動テストのみ

### 7. デプロイ環境未整備

- ❌ Vercel未設定
- ❌ 環境変数の管理方法未定
- ❌ CI/CD未設定

### 8. ドキュメント不足

- ⚠️ 要件定義が散在
- ⚠️ API仕様書なし
- ⚠️ セットアップ手順書なし

### 9. 保守性の課題

- ⚠️ コンポーネントが肥大化している箇所あり
- ⚠️ 型定義が分散している
- ⚠️ 定数管理が不統一

### 10. パフォーマンス未最適化

- ⚠️ 画像最適化不足
- ⚠️ コード分割なし
- ⚠️ キャッシング戦略なし

---

## 優先順位付け

### P0（最優先・デプロイ前に必須）

1. Convexセットアップ・本番連携
2. 認証機能の実装（Convex Auth）
3. データベーススキーマ定義
4. 基本的なCRUD操作の実装
5. Vercelデプロイ設定
6. 環境変数の管理
7. エラーハンドリングの統一

### P1（ベータ版公開時に必要）

1. Stripe本番連携（テストモード）
2. サブスクリプション管理機能
3. トライアル期間の自動判定
4. メール送信機能（Resend）
5. パスワードリセット機能
6. 基本的なセキュリティ対策
7. レスポンシブデザインの最終調整

### P2（有料化前に必要）

1. Stripe本番環境への移行
2. Webhook処理の実装
3. 決済失敗時の処理
4. メール認証
5. 請求履歴表示
6. サブスクリプション解約フロー
7. セキュリティ強化（CSRF、レート制限）

### P3（将来的に実装）

1. PayPay決済対応
2. ユニットテスト
3. E2Eテスト
4. CI/CD整備
5. パフォーマンス最適化
6. A/Bテスト
7. アナリティクス導入

---

## リリース計画

### フェーズ1: ベータ版公開（無料）

**目標: 2週間以内**

- Convex本番連携
- 認証機能実装
- 基本機能の動作確認
- Vercelデプロイ
- クローズドベータテスト（友人・知人）

**成功指標:**

- 10人が登録
- 致命的なバグなし
- 基本機能が正常動作

### フェーズ2: オープンベータ公開

**目標: フェーズ1から1週間後**

- メール送信機能実装
- エラーハンドリング強化
- セキュリティ対策実装
- パブリックベータ公開（X等で告知）

**成功指標:**

- 50人が登録
- フィードバック収集
- 継続率 > 30%

### フェーズ3: 有料化準備

**目標: フェーズ2から2週間後**

- Stripe本番連携
- サブスクリプション機能実装
- 決済フロー完成
- 利用規約・プライバシーポリシー最終確認

**成功指標:**

- Stripe審査通過
- テスト決済成功
- 法務チェック完了

### フェーズ4: 有料化スタート

**目標: フェーズ3から1週間後**

- トライアル期間終了の通知
- 有料プラン開始
- カスタマーサポート体制構築

**成功指標:**

- 初月5人の有料会員獲得
- MRR 1,000円達成
- チャーンレート < 20%

### フェーズ5: グロース

**目標: 継続的**

- マーケティング施策
- 機能追加
- ユーザーフィードバックの反映

**成功指標:**

- MRR 10万円達成（M&A視野）
- MAU 500人
- NPS > 50

---

## 参考資料

### 開発ドキュメント

- [Next.js Documentation](https://nextjs.org/docs)
- [Convex Documentation](https://docs.convex.dev/)
- [Stripe Documentation](https://stripe.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

### 類似サービス

- Notion（タスク管理・ワークスペース）
- Trello（カンバンボード）
- Asana（プロジェクト管理）
- Todoist（タスク管理）

### デザイン参考

- Excalidraw（手書き風UI）
- Linear（モダンなタスク管理UI）
- Vercel Dashboard（ミニマルデザイン）

---

**最終更新日: 2025年12月7日**
