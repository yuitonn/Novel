import { fireEvent, render, screen } from "@testing-library/react";
import * as fc from "fast-check";
import { MemoryRouter, Route, Routes } from "react-router";
import { describe, expect, it } from "vitest";
import {
  DesignFeature,
  HobbitFeature,
  NovelFeature,
  ProjectorFeature,
} from "../index";

/**
 * Property 2: Feature Page Navigation Consistency
 * For any feature page (projector, hobbit, design, novel), clicking the back button
 * SHALL navigate to "/" and clicking "Get Started" SHALL navigate to "/auth".
 * **Validates: Requirements 6.5, 6.6**
 *
 * Feature: react-router-migration, Property 2: Feature Page Navigation Consistency
 */
describe("Property 2: Feature Page Navigation Consistency", () => {
  // Define feature pages with their components and paths
  const featurePages = [
    {
      name: "projector",
      Component: ProjectorFeature,
      path: "/features/projector",
    },
    { name: "hobbit", Component: HobbitFeature, path: "/features/hobbit" },
    { name: "design", Component: DesignFeature, path: "/features/design" },
    { name: "novel", Component: NovelFeature, path: "/features/novel" },
  ] as const;

  // Arbitrary for selecting any feature page
  const featureArbitrary = fc.constantFrom(...featurePages);

  it("should navigate to '/' when clicking back button on any feature page", () => {
    fc.assert(
      fc.property(featureArbitrary, (feature) => {
        const { unmount } = render(
          <MemoryRouter initialEntries={[feature.path]}>
            <Routes>
              <Route path={feature.path} element={<feature.Component />} />
              <Route
                path="/"
                element={<div data-testid="landing-page">Landing Page</div>}
              />
            </Routes>
          </MemoryRouter>
        );

        // Find and click the back button (contains "戻る" text)
        const backButton = screen.getByRole("button", { name: /戻る/i });
        fireEvent.click(backButton);

        // Verify navigation to landing page
        expect(screen.getByTestId("landing-page")).toBeInTheDocument();

        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it("should navigate to '/auth?mode=signup' when clicking 'Get Started' on any feature page", () => {
    fc.assert(
      fc.property(featureArbitrary, (feature) => {
        const { unmount } = render(
          <MemoryRouter initialEntries={[feature.path]}>
            <Routes>
              <Route path={feature.path} element={<feature.Component />} />
              <Route
                path="/auth"
                element={<div data-testid="auth-page">Auth Page</div>}
              />
            </Routes>
          </MemoryRouter>
        );

        // Find and click the "はじめる" (Get Started) button
        const getStartedButton = screen.getByRole("button", {
          name: /はじめる/i,
        });
        fireEvent.click(getStartedButton);

        // Verify navigation to auth page
        expect(screen.getByTestId("auth-page")).toBeInTheDocument();

        unmount();
      }),
      { numRuns: 100 }
    );
  });
});
