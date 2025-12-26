# Design Document: Router Restructure

## Overview

React Router
v7のベストプラクティスに基づき、ルーター構成をリファクタリングする。単一ファイルの`AppRouter.tsx`から、コンテキスト別（Marketing/Auth/App）にルートを分割し、`createBrowserRouter`を使用したData
Mode構成に移行する。

### 主な変更点

1. `createBrowserRouter` + `RouterProvider`への移行
2. ルート定義をコンテキスト別ファイルに分割
3. `src/layouts/`フォルダの新設
4. `src/pages/`フォルダの削除
5. `AuthGuard`コンポーネントの実装

## Architecture

```
src/
├── router/
│   ├── index.ts              # エントリーポイント（RouterProvider）
│   ├── routes/
│   │   ├── index.ts          # 全ルートの結合
│   │   ├── marketing.tsx     # マーケティングルート
│   │   ├── auth.tsx          # 認証ルート
│   │   └── app.tsx           # アプリルート（認証必要）
│   └── guards/
│       └── AuthGuard.tsx     # 認証ガード
├── layouts/
│   ├── index.ts              # エクスポート
│   ├── AppLayout.tsx         # アプリ用レイアウト
│   ├── MarketingLayout.tsx   # マーケティング用レイアウト（新規）
│   └── AuthLayout.tsx        # 認証用レイアウト（新規）
├── features/                 # 変更なし
│   ├── app/
│   ├── auth/
│   └── marketing/
└── pages/                    # 削除
```

## Components and Interfaces

### Router Entry Point

```typescript
// src/router/index.ts
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { routes } from "./routes";

const router = createBrowserRouter(routes);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
```

### Route Configuration Interface

```typescript
// src/router/routes/types.ts
import type { RouteObject } from "react-router-dom";

export type AppRouteObject = RouteObject & {
  // 将来のloader/action対応
  loader?: () => Promise<unknown>;
  action?: (args: { request: Request }) => Promise<unknown>;
};
```

### Marketing Routes

```typescript
// src/router/routes/marketing.tsx
import { MarketingLayout } from "@/layouts";
import { LandingFeature } from "@/features/marketing/landing";
import { PricingFeature } from "@/features/marketing/pricing";
import { PrivacyPolicy, TermsOfService } from "@/features/marketing/legal";
import { CheckoutFeature, PayPayCheckoutFeature } from "@/features/marketing/checkout";
import type { AppRouteObject } from "./types";

export const marketingRoutes: AppRouteObject[] = [
  {
    element: <MarketingLayout />,
    children: [
      { path: "/", element: <LandingFeature /> },
      { path: "/pricing", element: <PricingFeature /> },
      { path: "/terms", element: <TermsOfService /> },
      { path: "/privacy", element: <PrivacyPolicy /> },
      { path: "/checkout", element: <CheckoutFeature /> },
      { path: "/checkout/paypay", element: <PayPayCheckoutFeature /> },
    ],
  },
];
```

### Auth Routes

```typescript
// src/router/routes/auth.tsx
import { AuthLayout } from "@/layouts";
import { AuthFeature } from "@/features/auth";
import type { AppRouteObject } from "./types";

export const authRoutes: AppRouteObject[] = [
  {
    element: <AuthLayout />,
    children: [
      { path: "/auth", element: <AuthFeature /> },
    ],
  },
];
```

### App Routes (Protected)

```typescript
// src/router/routes/app.tsx
import { AppLayout } from "@/layouts";
import { AuthGuard } from "../guards/AuthGuard";
import { ProjectListFeature, ProjectFeature } from "@/features/app/project";
import { HobbitFeature } from "@/features/app/hobbit";
import { DesignFeature } from "@/features/app/design";
import { NovelFeature } from "@/features/app/novel";
import { SettingsFeature } from "@/features/app/settings";
import { Navigate } from "react-router-dom";
import type { AppRouteObject } from "./types";

export const appRoutes: AppRouteObject[] = [
  {
    element: (
      <AuthGuard>
        <AppLayout />
      </AuthGuard>
    ),
    children: [
      { path: "/projects", element: <ProjectListFeature /> },
      { path: "/projects/:projectId", element: <ProjectFeature /> },
      { path: "/projects/:projectId/hobbits", element: <HobbitFeature /> },
      { path: "/projects/:projectId/hobbits/:hobbitId", element: <HobbitFeature /> },
      { path: "/projects/:projectId/designs", element: <DesignFeature /> },
      { path: "/projects/:projectId/novels", element: <NovelFeature /> },
      { path: "/projects/:projectId/novels/:novelId", element: <NovelFeature /> },
      { path: "/settings", element: <SettingsFeature /> },
    ],
  },
  // リダイレクト
  { path: "/app", element: <Navigate to="/projects" replace /> },
];
```

### Routes Aggregation

```typescript
// src/router/routes/index.ts
import { Navigate } from "react-router-dom";
import { marketingRoutes } from "./marketing";
import { authRoutes } from "./auth";
import { appRoutes } from "./app";
import type { AppRouteObject } from "./types";

export const routes: AppRouteObject[] = [
  ...marketingRoutes,
  ...authRoutes,
  ...appRoutes,
  // Catch-all
  { path: "*", element: <Navigate to="/" replace /> },
];
```

### AuthGuard Component

```typescript
// src/router/guards/AuthGuard.tsx
import { Navigate, useLocation } from "react-router-dom";
import { useAuthStore } from "@/stores/authStore";

interface AuthGuardProps {
  children: React.ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const { isAuthenticated } = useAuthStore();
  const location = useLocation();

  if (!isAuthenticated) {
    // 元のURLを保存してリダイレクト
    return <Navigate to="/auth" state={{ from: location.pathname }} replace />;
  }

  return <>{children}</>;
}
```

### Layout Components

```typescript
// src/layouts/MarketingLayout.tsx
import { Outlet } from "react-router-dom";

export function MarketingLayout() {
  return (
    <div className="min-h-screen">
      <Outlet />
    </div>
  );
}
```

```typescript
// src/layouts/AuthLayout.tsx
import { Outlet } from "react-router-dom";

export function AuthLayout() {
  return (
    <div className="min-h-screen bg-white">
      <Outlet />
    </div>
  );
}
```

```typescript
// src/layouts/AppLayout.tsx
// 既存のAppLayoutをpages/app/から移動
// Outlet使用は維持
```

## Data Models

ルーティングに関するデータモデルは既存のものを使用。新規データモデルは不要。

## Correctness Properties

_A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a
formal statement about what the system should do. Properties serve as the bridge between human-readable specifications
and machine-verifiable correctness guarantees._

### Property 1: Route Configuration Structure

_For any_ route configuration file (marketing.tsx, auth.tsx, app.tsx), the exported routes SHALL be an array of valid
RouteObject with required properties (path or index, element or children).

**Validates: Requirements 1.3, 2.3**

### Property 2: AuthGuard Redirect Behavior

_For any_ unauthenticated user accessing any App_Context route, the AuthGuard SHALL redirect to /auth with the original
path preserved in location state.

**Validates: Requirements 5.1, 5.3**

### Property 3: AuthGuard Render Behavior

_For any_ authenticated user accessing any App_Context route, the AuthGuard SHALL render the child components without
redirect.

**Validates: Requirements 5.2**

### Property 4: URL Pattern Preservation

_For any_ existing URL pattern in the current application, the new router configuration SHALL route to the equivalent
Feature component.

**Validates: Requirements 6.1, 6.2**

### Property 5: Layout Outlet Rendering

_For any_ Layout component (AppLayout, MarketingLayout, AuthLayout), child routes SHALL be rendered via Outlet
component.

**Validates: Requirements 3.2**

## Error Handling

| エラー           | 対応                               |
| ---------------- | ---------------------------------- |
| 未認証アクセス   | /authへリダイレクト（元URLを保存） |
| 不明なURL        | /へリダイレクト                    |
| ルート設定エラー | 開発時にTypeScriptで検出           |

## Testing Strategy

### Unit Tests

- AuthGuard: 認証状態に応じたリダイレクト/レンダリング
- 各Layoutコンポーネント: Outletのレンダリング

### Property-Based Tests

- Property 1: ルート設定の構造検証
- Property 2-3: AuthGuardの動作検証
- Property 4: URLパターンの保存検証

### Integration Tests

- 全URLパターンのナビゲーション確認
- 認証フローの確認（未認証→ログイン→リダイレクト）

### Testing Framework

- Vitest + React Testing Library
- @testing-library/react-router（ルーティングテスト用）
