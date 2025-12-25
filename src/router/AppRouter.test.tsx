import { render } from "@testing-library/react";
import * as fc from "fast-check";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { AppRouter } from "./AppRouter";

describe("Route Coverage", () => {
  const appStateRoutes = [
    { appState: "landing", path: "/", expectedContent: "今すぐはじめる" },
    { appState: "auth", path: "/auth?mode=login", expectedContent: "ログイン" },
    { appState: "terms", path: "/terms", expectedContent: "利用規約" },
    { appState: "privacy", path: "/privacy", expectedContent: "プライバシー" },
    { appState: "app", path: "/app", expectedContent: "プロジェクト" },
  ] as const;

  const appStateArbitrary = fc.constantFrom(...appStateRoutes);

  it("should render the correct component for each route", () => {
    fc.assert(
      fc.property(appStateArbitrary, (route) => {
        const { unmount } = render(
          <MemoryRouter initialEntries={[route.path]}>
            <AppRouter />
          </MemoryRouter>
        );
        const pageContent = document.body.textContent || "";
        expect(pageContent.includes(route.expectedContent)).toBe(true);
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it("should have 5 defined routes", () => {
    expect(appStateRoutes.length).toBe(5);
  });
});

describe("Invalid Route Handling", () => {
  const validRoutes = ["/", "/auth", "/terms", "/privacy", "/app"];

  const invalidPathArbitrary = fc
    .stringMatching(/^\/[a-z0-9-/]*$/)
    .filter((path) => {
      const basePath = path.split("?")[0];
      return !validRoutes.includes(basePath);
    })
    .map((path) => (path === "/" ? "/invalid-route" : path));

  it("should redirect undefined routes to landing page", () => {
    fc.assert(
      fc.property(invalidPathArbitrary, (invalidPath) => {
        const { unmount } = render(
          <MemoryRouter initialEntries={[invalidPath]}>
            <AppRouter />
          </MemoryRouter>
        );
        const pageContent = document.body.textContent || "";
        expect(pageContent.includes("今すぐはじめる")).toBe(true);
        unmount();
      }),
      { numRuns: 100 }
    );
  });
});
