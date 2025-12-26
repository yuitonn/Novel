# Design Document

## Overview

features/ディレクトリを再構成し、関連機能のグルーピング、コンポーネントの責務分離、一貫したディレクトリ構造を実現する。

## Architecture

### 現在の構造

```
src/features/
├── action/          # UIもロジックも混在
├── auth/            # 認証
├── checkout/        # 決済
├── design/          # Design管理
├── hobbit/          # Hobbitマトリクス
├── landing/         # ランディング
├── legal/           # 法務
├── novel/           # 振り返り記録
├── pricing/         # 料金
├── project/         # プロジェクト
└── settings/        # 設定
```

### 新しい構造

```
src/features/
├── auth/                    # 認証（独立性が高いため維持）
│   ├── AuthFeature.tsx
│   ├── hooks/
│   ├── schemas/
│   ├── __tests__/
│   └── index.ts
│
├── marketing/               # マーケティング関連機能
│   ├── landing/
│   │   ├── LandingFeature.tsx
│   │   ├── components/
│   │   ├── hooks/
│   │   └── index.ts
│   ├── pricing/
│   │   ├── PricingFeature.tsx
│   │   ├── hooks/
│   │   └── index.ts
│   ├── checkout/
│   │   ├── CheckoutFeature.tsx
│   │   ├── hooks/
│   │   ├── __tests__/
│   │   └── index.ts
│   ├── legal/
│   │   ├── LegalFeature.tsx
│   │   ├── components/
│   │   ├── __tests__/
│   │   └── index.ts
│   └── index.ts
│
└── app/                     # アプリ本体機能
    ├── project/
    │   ├── ProjectFeature.tsx
    │   ├── components/
    │   ├── hooks/
    │   ├── schemas/
    │   └── index.ts
    ├── hobbit/
    │   ├── HobbitFeature.tsx
    │   ├── components/
    │   ├── hooks/
    │   ├── schemas/
    │   └── index.ts
    ├── design/
    │   ├── DesignFeature.tsx
    │   ├── components/
    │   ├── hooks/
    │   ├── schemas/
    │   └── index.ts
    ├── action/
    │   ├── ActionFeature.tsx
    │   ├── components/
    │   ├── hooks/
    │   ├── constants.ts
    │   └── index.ts
    ├── novel/
    │   ├── NovelFeature.tsx
    │   ├── components/
    │   ├── hooks/
    │   ├── schemas/
    │   └── index.ts
    ├── settings/
    │   ├── SettingsFeature.tsx
    │   ├── hooks/
    │   └── index.ts
    └── index.ts
```

## Components and Interfaces

### Feature内部構造の標準化

各featureは以下の構造に従う：

```typescript
// feature/index.ts - Public API
export { FeatureNameFeature } from './FeatureNameFeature';
// 外部から必要なコンポーネントのみexport

// feature/FeatureNameFeature.tsx - メインコンポーネント
// 外部からのエントリーポイント
// 内部コンポーネントを組み合わせてUIを構築

// feature/components/ - 内部コンポーネント
// feature内でのみ使用されるコンポーネント

// feature/hooks/ - カスタムフック
// ビジネスロジックを分離

// feature/schemas/ - Zodスキーマ
// フォームバリデーション

// feature/constants.ts - 定数
// 設定値、マッピングなど
```

### ActionViewのリファクタリング

現在のActionView.tsx（約250行）を以下に分割：

```
action/
├── ActionFeature.tsx        # メインコンポーネント（旧ActionView）
├── components/
│   ├── ActionHeader.tsx     # ヘッダー部分
│   ├── ActionProgress.tsx   # 進捗表示
│   ├── DesignCard.tsx       # デザインカード
│   └── CompletionSection.tsx # 完了セクション
├── hooks/
│   └── useAction.ts         # ロジック抽出
├── constants.ts             # 象限設定
└── index.ts
```

### Novelのコンポーネント整理

```
novel/
├── NovelFeature.tsx         # メインコンポーネント（旧NovelView）
├── components/
│   ├── NovelDetail.tsx      # 詳細表示
│   ├── NovelLabelModal.tsx  # ラベル選択モーダル
│   └── NovelCard.tsx        # カード表示
├── hooks/
│   └── useNovels.ts
├── schemas/
│   └── novelSchema.ts
└── index.ts
```

## Data Models

変更なし。既存の型定義を維持。

## Correctness Properties

_A property is a characteristic or behavior that should hold true across all valid executions of a system._

このリファクタリングは主にファイル構造の変更であり、機能的な変更は含まない。検証は以下で行う：

**Example 1: ビルド成功** リファクタリング後、`npm run build`が成功すること。 **Validates: Requirements 6.2**

**Example 2: テスト成功** リファクタリング後、`npm test`が全てパスすること。 **Validates: Requirements 6.3**

## Error Handling

- インポートパスの更新漏れ → TypeScriptコンパイルエラーで検出
- 循環参照 → ESLintで検出

## Testing Strategy

### 検証方法

1. **ビルド検証**: `npm run build`の成功
2. **テスト検証**: `npm test`の全テストパス
3. **手動検証**: アプリケーションの動作確認

### 段階的移行

1. marketing/への移動とインポート更新
2. app/への移動とインポート更新
3. ActionViewのリファクタリング
4. Novelのコンポーネント整理
5. 最終検証
