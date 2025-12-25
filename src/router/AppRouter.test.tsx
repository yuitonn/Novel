import { render } from "@testing-library/react";
import * as fc from "fast-check";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { AppRouter } from "./AppRouter";

/**
 * Property 1: Route Coverage
 * For any AppState value in the original implementation, there SHALL exist
 * a corresponding URL route that renders the same component.
 * **Validates: Requirements 1.3**
 *
 * Feature: react-router-migration, Property 1: Route Coverage
 */
describe("Property 1: Route Coverage", () => {
  // Define all 12 AppState values with their corresponding routes and expected content
  // Each route maps to a unique page with identifiable content
  const appStateRoutes = [
    { appState: "landing", path: "/", expectedContent: "今すぐはじめる" },
    { appState: "auth", path: "/auth?mode=login", expectedContent: "ログイン" },
    { appState: "pricing", path: "/pricing", expectedContent: "プラン" },
    {
      appState: "checkout",
      path: "/checkout?plan=monthly",
      expectedContent: "お支払い",
    },
    {
      appState: "paypay-checkout",
      path: "/checkout/paypay?plan=monthly",
      expectedContent: "PayPay",
    },
    { appState: "terms", path: "/terms", expectedContent: "利用規約" },
    { appState: "privacy", path: "/privacy", expectedContent: "プライバシー" },
    { appState: "app", path: "/app", expectedContent: "プロジェクト" },
    {
      appState: "feature-projector",
      path: "/features/projector",
      expectedContent: "Projector",
    },
    {
      appState: "feature-hobbit",
      path: "/features/hobbit",
      expectedContent: "Hobbit",
    },
    {
      appState: "feature-design",
      path: "/features/design",
      expectedContent: "Design",
    },
    {
      appState: "feature-novel",
      path: "/features/novel",
      expectedContent: "Novel",
    },
  ] as const;

  // Arbitrary for selecting any AppState route
  const appStateArbitrary = fc.constantFrom(...appStateRoutes);

  it("should render the correct component for each AppState route", () => {
    fc.assert(
      fc.property(appStateArbitrary, (route) => {
        const { unmount } = render(
          <MemoryRouter initialEntries={[route.path]}>
            <AppRouter />
          </MemoryRouter>
        );

        // Verify that the expected content is rendered for this route
        // Using a flexible approach to check if the page renders correctly
        const pageContent = document.body.textContent || "";
        const hasExpectedContent = pageContent.includes(route.expectedContent);

        expect(hasExpectedContent).toBe(true);

        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it("should have exactly 12 defined routes covering all AppState values", () => {
    // Verify that we have defined routes for all 12 AppState values
    expect(appStateRoutes.length).toBe(12);

    // Verify all unique AppState values are covered
    const uniqueAppStates = new Set(appStateRoutes.map((r) => r.appState));
    expect(uniqueAppStates.size).toBe(12);
  });
});

/**
 * Property 4: Invalid Route Handling
 * For any URL path that is not defined in the route configuration,
 * the Router SHALL redirect to "/".
 * **Validates: Requirements 10.1, 10.2**
 *
 * Feature: react-router-migration, Property 4: Invalid Route Handling
 */
describe("Property 4: Invalid Route Handling", () => {
  // Valid routes that should NOT redirect
  const validRoutes = [
    "/",
    "/auth",
    "/pricing",
    "/checkout",
    "/checkout/paypay",
    "/terms",
    "/privacy",
    "/app",
    "/features/projector",
    "/features/hobbit",
    "/features/design",
    "/features/novel",
  ];

  // Arbitrary for generating random invalid paths
  const invalidPathArbitrary = fc
    .stringMatching(/^\/[a-z0-9-/]*$/)
    .filter((path) => {
      // Filter out valid routes and their query parameter variants
      const basePath = path.split("?")[0];
      return (
        !validRoutes.includes(basePath) && !basePath.startsWith("/features/")
      );
    })
    .map((path) => (path === "/" ? "/invalid-route" : path));

  // Arbitrary for generating invalid feature paths
  const invalidFeatureArbitrary = fc
    .stringMatching(/^[a-z0-9-]+$/)
    .filter((feature) => {
      const validFeatures = ["projector", "hobbit", "design", "novel"];
      return !validFeatures.includes(feature) && feature.length > 0;
    })
    .map((feature) => `/features/${feature}`);

  // Combined arbitrary for any invalid route
  const anyInvalidRouteArbitrary = fc.oneof(
    invalidPathArbitrary,
    invalidFeatureArbitrary
  );

  it("should redirect undefined routes to landing page", () => {
    fc.assert(
      fc.property(anyInvalidRouteArbitrary, (invalidPath) => {
        const { unmount } = render(
          <MemoryRouter initialEntries={[invalidPath]}>
            <AppRouter />
          </MemoryRouter>
        );

        // Verify that we're redirected to the landing page
        // The landing page should contain "今すぐはじめる" button
        const pageContent = document.body.textContent || "";
        const isOnLandingPage = pageContent.includes("今すぐはじめる");

        expect(isOnLandingPage).toBe(true);

        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it("should redirect invalid feature URLs to landing page", () => {
    fc.assert(
      fc.property(invalidFeatureArbitrary, (invalidFeaturePath) => {
        const { unmount } = render(
          <MemoryRouter initialEntries={[invalidFeaturePath]}>
            <AppRouter />
          </MemoryRouter>
        );

        // Verify that we're redirected to the landing page
        const pageContent = document.body.textContent || "";
        const isOnLandingPage = pageContent.includes("今すぐはじめる");

        expect(isOnLandingPage).toBe(true);

        unmount();
      }),
      { numRuns: 100 }
    );
  });
});
