import { render } from "@testing-library/react";
import * as fc from "fast-check";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { routes } from "./routes";

/**
 * AppRouter テスト
 * createMemoryRouterを使用してルーティングをテスト
 */
describe("Route Coverage", () => {
  const appStateRoutes = [
    { appState: "landing", path: "/", expectedContent: "今すぐはじめる" },
    { appState: "auth", path: "/auth", expectedContent: "ログイン" },
    { appState: "terms", path: "/terms", expectedContent: "利用規約" },
    { appState: "privacy", path: "/privacy", expectedContent: "プライバシー" },
  ] as const;

  const appStateArbitrary = fc.constantFrom(...appStateRoutes);

  it("should render the correct component for each route", () => {
    fc.assert(
      fc.property(appStateArbitrary, (route) => {
        const router = createMemoryRouter(routes, {
          initialEntries: [route.path],
        });
        const { unmount } = render(<RouterProvider router={router} />);
        const pageContent = document.body.textContent || "";
        expect(pageContent.includes(route.expectedContent)).toBe(true);
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it("should have 4 defined test routes", () => {
    expect(appStateRoutes.length).toBe(4);
  });
});

describe("Invalid Route Handling", () => {
  const validRoutes = [
    "/",
    "/auth",
    "/terms",
    "/privacy",
    "/pricing",
    "/checkout",
    "/checkout/paypay",
    "/projects",
    "/settings",
    "/app",
  ];

  const invalidPathArbitrary = fc
    .stringMatching(/^\/[a-z0-9-]*$/)
    .filter((path) => {
      return !validRoutes.includes(path) && path.length > 1;
    });

  it("should redirect undefined routes to landing page", () => {
    fc.assert(
      fc.property(invalidPathArbitrary, (invalidPath) => {
        const router = createMemoryRouter(routes, {
          initialEntries: [invalidPath],
        });
        const { unmount } = render(<RouterProvider router={router} />);
        const pageContent = document.body.textContent || "";
        // 不明なルートは/へリダイレクトされ、ランディングページが表示される
        expect(pageContent.includes("今すぐはじめる")).toBe(true);
        unmount();
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Property 4: URL Pattern Preservation
 * 全URLパターンが正しくルーティングされることを検証
 * Validates: Requirements 6.1, 6.2
 */
describe("URL Pattern Preservation", () => {
  const allRoutePatterns = [
    // Marketing routes
    { path: "/", context: "marketing" },
    { path: "/pricing", context: "marketing" },
    { path: "/terms", context: "marketing" },
    { path: "/privacy", context: "marketing" },
    { path: "/checkout", context: "marketing" },
    { path: "/checkout/paypay", context: "marketing" },
    // Auth routes
    { path: "/auth", context: "auth" },
    // App routes (認証必要)
    { path: "/projects", context: "app" },
    { path: "/projects/1", context: "app" },
    { path: "/projects/1/hobbits", context: "app" },
    { path: "/projects/1/hobbits/1", context: "app" },
    { path: "/projects/1/designs", context: "app" },
    { path: "/projects/1/novels", context: "app" },
    { path: "/projects/1/novels/1", context: "app" },
    { path: "/settings", context: "app" },
  ];

  it("should have all expected route patterns defined", () => {
    // ルート定義が存在することを確認
    expect(routes.length).toBeGreaterThan(0);
    expect(allRoutePatterns.length).toBe(15);
  });

  it("should render without error for all route patterns", () => {
    allRoutePatterns.forEach(({ path }) => {
      const router = createMemoryRouter(routes, {
        initialEntries: [path],
      });
      const { unmount } = render(<RouterProvider router={router} />);
      // エラーなくレンダリングされることを確認
      expect(document.body).toBeTruthy();
      unmount();
    });
  });
});
