# Design Document: React Router v7 Migration

## Overview

現在のApp.tsxで実装されている状態ベースのルーティング（12種類のAppState）をReact Router
v7に移行する。この移行により、URLベースのナビゲーション、ブラウザ履歴の活用、ディープリンク対応が可能になる。

### 現状のアーキテクチャ

```
App.tsx
├── useState<AppState> で画面状態を管理
├── if文で12種類のコンポーネントを切り替え
└── コールバック関数でsetAppStateを呼び出し
```

### 移行後のアーキテクチャ

```
main.tsx
└── BrowserRouter
    └── App.tsx (Routes定義)
        ├── "/" → LandingPage
        ├── "/auth" → AuthPage
        ├── "/pricing" → PricingPage
        ├── "/checkout" → CheckoutPage
        ├── "/checkout/paypay" → PayPayCheckoutPage
        ├── "/features/:feature" → FeaturePages
        ├── "/terms" → TermsOfServicePage
        ├── "/privacy" → PrivacyPolicyPage
        ├── "/app" → MainApp
        └── "*" → Navigate to "/"
```

## Architecture

### ルーティング構成図

```mermaid
graph TD
    subgraph Public Routes
        Landing["/"]
        Auth["/auth"]
        Pricing["/pricing"]
        Checkout["/checkout"]
        PayPay["/checkout/paypay"]
        Terms["/terms"]
        Privacy["/privacy"]
        Features["/features/:feature"]
    end

    subgraph Protected Routes
        App["/app"]
    end

    Landing -->|Get Started| Auth
    Landing -->|Login| Auth
    Landing -->|Feature Link| Features
    Landing -->|Terms| Terms
    Landing -->|Privacy| Privacy

    Auth -->|Login Success| App
    Auth -->|Signup Success| Pricing
    Auth -->|Back| Landing

    Pricing -->|Card Payment| Checkout
    Pricing -->|PayPay Payment| PayPay
    Pricing -->|Back| Landing

    Checkout -->|Complete| App
    Checkout -->|Back| Pricing

    PayPay -->|Complete| App
    PayPay -->|Back| Pricing

    Features -->|Back| Landing
    Features -->|Get Started| Auth

    App -->|Logout| Landing
```

### URL設計

| AppState          | URL                   | Query Parameters         |
| ----------------- | --------------------- | ------------------------ |
| landing           | `/`                   | -                        |
| auth              | `/auth`               | `mode=login\|signup`     |
| pricing           | `/pricing`            | -                        |
| checkout          | `/checkout`           | `plan=monthly\|lifetime` |
| paypay-checkout   | `/checkout/paypay`    | `plan=monthly\|lifetime` |
| terms             | `/terms`              | -                        |
| privacy           | `/privacy`            | -                        |
| app               | `/app`                | -                        |
| feature-projector | `/features/projector` | -                        |
| feature-hobbit    | `/features/hobbit`    | -                        |
| feature-design    | `/features/design`    | -                        |
| feature-novel     | `/features/novel`     | -                        |

## Components and Interfaces

### 新規作成ファイル

```typescript
// src/router/index.tsx - ルーター設定のエントリーポイント
export { AppRouter } from './AppRouter';

// src/router/AppRouter.tsx - ルート定義
import { BrowserRouter, Routes, Route, Navigate } from 'react-router';

export const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/checkout/paypay" element={<PayPayCheckoutPage />} />
      <Route path="/features/:feature" element={<FeatureRouter />} />
      <Route path="/terms" element={<TermsOfServicePage />} />
      <Route path="/privacy" element={<PrivacyPolicyPage />} />
      <Route path="/app" element={<MainApp />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </BrowserRouter>
);

// src/router/FeatureRouter.tsx - 機能ページのルーティング
import { useParams, Navigate } from 'react-router';

export const FeatureRouter = () => {
  const { feature } = useParams<{ feature: string }>();

  switch (feature) {
    case 'projector': return <ProjectorPage />;
    case 'hobbit': return <HobbitPage />;
    case 'design': return <DesignPage />;
    case 'novel': return <NovelFeaturePage />;
    default: return <Navigate to="/" replace />;
  }
};
```

### 修正が必要なコンポーネント

各ページコンポーネントのProps変更：

```typescript
// Before: コールバック関数でナビゲーション
type LandingPageProps = {
  onGetStarted: () => void;
  onLogin: () => void;
  onViewFeature: (feature: string) => void;
  onViewTerms: () => void;
  onViewPrivacy: () => void;
};

// After: useNavigateフックでナビゲーション
type LandingPageProps = {
  // Propsは不要になる（内部でuseNavigateを使用）
};
```

### ナビゲーションフック

```typescript
// src/hooks/useAppNavigation.ts
import { useNavigate, useSearchParams, useLocation } from 'react-router';

export const useAppNavigation = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const location = useLocation();

  return {
    // ランディングページへ
    goToLanding: () => navigate('/'),

    // 認証ページへ
    goToAuth: (mode: 'login' | 'signup') =>
      navigate(`/auth?mode=${mode}`),

    // 料金ページへ
    goToPricing: () => navigate('/pricing'),

    // チェックアウトへ
    goToCheckout: (plan: 'monthly' | 'lifetime', method: 'card' | 'paypay') => {
      const path = method === 'paypay' ? '/checkout/paypay' : '/checkout';
      navigate(`${path}?plan=${plan}`);
    },

    // 機能ページへ
    goToFeature: (feature: string) => navigate(`/features/${feature}`),

    // 法的ページへ（戻り先を記憶）
    goToTerms: () => navigate('/terms', { state: { from: location.pathname } }),
    goToPrivacy: () => navigate('/privacy', { state: { from: location.pathname } }),

    // アプリへ
    goToApp: () => navigate('/app'),

    // 戻る（履歴または指定先）
    goBack: (fallback = '/') => {
      const from = location.state?.from;
      navigate(from || fallback);
    },

    // クエリパラメータ取得
    getAuthMode: () => searchParams.get('mode') as 'login' | 'signup' | null,
    getPlan: () => searchParams.get('plan') as 'monthly' | 'lifetime' | null,
  };
};
```

## Data Models

### Route State Types

```typescript
// src/types/router.ts

// 法的ページへの遷移時に渡す状態
type LegalPageState = {
  from: string; // 遷移元のパス
};

// チェックアウトページへの遷移時に渡す状態（クエリパラメータの代替）
type CheckoutState = {
  plan: 'monthly' | 'lifetime';
};

// 認証ページへの遷移時に渡す状態
type AuthState = {
  mode: 'login' | 'signup';
  redirectTo?: string; // 認証後のリダイレクト先
};
```

### URL Query Parameters

| ページ           | パラメータ | 値                | 説明       |
| ---------------- | ---------- | ----------------- | ---------- |
| /auth            | mode       | login, signup     | 認証モード |
| /checkout        | plan       | monthly, lifetime | 選択プラン |
| /checkout/paypay | plan       | monthly, lifetime | 選択プラン |

## Correctness Properties

_A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a
formal statement about what the system should do. Properties serve as the bridge between human-readable specifications
and machine-verifiable correctness guarantees._

### Property 1: Route Coverage

_For any_ AppState value in the original implementation, there SHALL exist a corresponding URL route that renders the
same component. **Validates: Requirements 1.3**

### Property 2: Feature Page Navigation Consistency

_For any_ feature page (projector, hobbit, design, novel), clicking the back button SHALL navigate to "/" and clicking
"Get Started" SHALL navigate to "/auth". **Validates: Requirements 6.5, 6.6**

### Property 3: Legal Page Back Navigation

_For any_ page that navigates to /terms or /privacy, clicking back on the legal page SHALL return to the original page.
**Validates: Requirements 7.3, 7.4, 9.3**

### Property 4: Invalid Route Handling

_For any_ URL path that is not defined in the route configuration, the Router SHALL redirect to "/". **Validates:
Requirements 10.1, 10.2**

### Property 5: Query Parameter Preservation

_For any_ navigation to /checkout or /checkout/paypay with a plan parameter, the CheckoutPage SHALL receive and display
the correct plan information. **Validates: Requirements 5.3, 9.1**

## Error Handling

### 無効なルートパラメータ

```typescript
// /features/:feature で無効なfeature値が渡された場合
const FeatureRouter = () => {
  const { feature } = useParams();
  const validFeatures = ['projector', 'hobbit', 'design', 'novel'];

  if (!feature || !validFeatures.includes(feature)) {
    return <Navigate to="/" replace />;
  }
  // ...
};
```

### 必須クエリパラメータの欠落

```typescript
// /checkout でplanパラメータがない場合
const CheckoutPage = () => {
  const { getPlan } = useAppNavigation();
  const plan = getPlan();

  if (!plan) {
    return <Navigate to="/pricing" replace />;
  }
  // ...
};
```

### ブラウザ履歴の不整合

```typescript
// 戻り先が不明な場合のフォールバック
const goBack = (fallback = '/') => {
  const from = location.state?.from;
  if (from && typeof from === 'string') {
    navigate(from);
  } else {
    navigate(fallback);
  }
};
```

## Testing Strategy

### Unit Tests

- 各ルートが正しいコンポーネントをレンダリングするか
- useAppNavigationフックの各メソッドが正しいURLを生成するか
- クエリパラメータの解析が正しく動作するか

### Property-Based Tests

- Property 1: 全AppState値に対応するルートの存在確認
- Property 2: 全機能ページでの戻る/Get Started動作の一貫性
- Property 3: 任意のページから法的ページへの遷移と戻りの動作
- Property 4: ランダムな無効URLでのリダイレクト動作
- Property 5: 全プラン値でのクエリパラメータ引き継ぎ

### Integration Tests

- ユーザーフロー全体（Landing → Auth → Pricing → Checkout → App）
- ブラウザの戻る/進むボタンとの連携
- ディープリンクからのアクセス

### Testing Library

- Vitest（テストランナー）
- @testing-library/react（コンポーネントテスト）
- fast-check（プロパティベーステスト）
- MemoryRouter（テスト用ルーター）
