# Design Document

## Overview

pages/ディレクトリをルーティングエントリーポイントのみに簡素化し、UI実装をfeatures/に移行する。Feature-Sliced
Designパターンに従い、各機能を独立したfeatureとして構成する。

## Architecture

### Before（現状）

```
src/
├── pages/
│   ├── LandingPage.tsx      # 1038行 - UI実装が直接記述
│   ├── AuthPage.tsx         # 202行
│   ├── PricingPage.tsx      # 346行
│   ├── CheckoutPage.tsx     # 378行
│   ├── SettingsPage.tsx     # 387行
│   └── ...
└── features/
    ├── project/
    ├── hobbit/
    ├── design/
    └── novel/
```

### After（目標）

```
src/
├── pages/                    # ルーティングのみ（各5-20行）
│   ├── LandingPage.tsx       # → <LandingFeature />
│   ├── AuthPage.tsx          # → <AuthFeature />
│   ├── PricingPage.tsx       # → <PricingFeature />
│   └── ...
└── features/
    ├── landing/              # 新規
    │   ├── index.ts
    │   ├── LandingFeature.tsx
    │   └── components/
    │       ├── HeroSection.tsx
    │       ├── ProblemsSection.tsx
    │       └── ...
    ├── auth/                 # 新規
    │   ├── index.ts
    │   ├── AuthFeature.tsx
    │   ├── hooks/
    │   │   └── useAuth.ts
    │   └── components/
    │       ├── LoginForm.tsx
    │       └── SignupForm.tsx
    ├── pricing/              # 新規
    ├── checkout/             # 新規
    ├── legal/                # 新規
    ├── settings/             # 新規
    ├── feature-pages/        # 新規
    ├── project/              # 既存
    ├── hobbit/               # 既存
    ├── design/               # 既存
    └── novel/                # 既存
```

## Components and Interfaces

### Page Component Pattern

```typescript
// pages/AuthPage.tsx - 薄いラッパー
import { AuthFeature } from "@/features/auth";

export function AuthPage() {
  return <AuthFeature />;
}
```

### Feature Component Pattern

```typescript
// features/auth/AuthFeature.tsx
import { useAuth } from "./hooks/useAuth";
import { LoginForm } from "./components/LoginForm";
import { SignupForm } from "./components/SignupForm";

export function AuthFeature() {
  const { isLogin, setIsLogin, handleSubmit, ... } = useAuth();

  return (
    <div>
      {isLogin ? <LoginForm /> : <SignupForm />}
    </div>
  );
}
```

### Feature Directory Structure

```
features/{feature-name}/
├── index.ts                  # バレルエクスポート
├── {Feature}Feature.tsx      # メインコンポーネント
├── hooks/                    # カスタムフック（オプション）
│   └── use{Feature}.ts
├── components/               # 内部UIパーツ（オプション）
│   └── {Component}.tsx
└── __tests__/                # テスト（オプション）
    └── {Feature}.test.tsx
```

## Data Models

既存の型定義（src/types/）をそのまま使用。新規の型が必要な場合は各feature内に配置。

## Correctness Properties

_A property is a characteristic or behavior that should hold true across all valid executions of a system._

### Property 1: Page Simplicity

_For any_ page component, the component SHALL contain only imports and a single JSX return statement rendering a Feature
component. **Validates: Requirements 1.1, 1.2, 1.3, 1.4**

### Property 2: Feature Encapsulation

_For any_ feature, all UI implementation and business logic SHALL be contained within the feature directory.
**Validates: Requirements 2.1, 3.1, 4.1, 5.1, 6.1, 7.1, 8.1**

### Property 3: Build Integrity

_For any_ code change, the build SHALL succeed and all tests SHALL pass. **Validates: Requirements 11.1, 11.2, 11.3**

## Error Handling

- インポートエラー: パスエイリアス（@/features/）を使用
- 型エラー: 既存の型定義を再利用
- テスト失敗: 移行後も同じテストカバレッジを維持

## Testing Strategy

### Unit Tests

- 各Feature Componentの基本レンダリングテスト
- Custom Hooksのロジックテスト

### Integration Tests

- 既存のページテストをfeatures/**tests**/に移行
- ナビゲーションフローのテスト

### Property Tests

- ページコンポーネントの行数チェック（20行以下）
- Feature exportの存在確認

## Migration Order

優先度順（依存関係と複雑さを考慮）:

1. **auth** - 独立性が高く、シンプル
2. **legal** - 静的コンテンツ、依存なし
3. **pricing** - 独立性が高い
4. **checkout** - pricingに依存
5. **settings** - 独立性が高い
6. **feature-pages** - 独立性が高い
7. **landing** - 最も大きい、最後に対応
