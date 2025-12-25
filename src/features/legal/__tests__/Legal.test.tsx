import { fireEvent, render, screen } from "@testing-library/react";
import * as fc from "fast-check";
import { MemoryRouter, Route, Routes } from "react-router";
import { describe, expect, it } from "vitest";
import { PrivacyPolicy, TermsOfService } from "../index";

/**
 * Property 3: Legal Page Back Navigation
 * For any page that navigates to /terms or /privacy, clicking back on the legal page
 * SHALL return to the original page.
 * **Validates: Requirements 7.3, 7.4, 9.3**
 */
describe("Legal Feature - Back Navigation", () => {
  const legalPages = [
    { name: "terms", Component: TermsOfService, path: "/terms" },
    { name: "privacy", Component: PrivacyPolicy, path: "/privacy" },
  ] as const;

  const sourcePages = [
    { name: "landing", path: "/" },
    { name: "pricing", path: "/pricing" },
    { name: "auth", path: "/auth" },
    { name: "app", path: "/app" },
    { name: "feature-projector", path: "/features/projector" },
    { name: "feature-hobbit", path: "/features/hobbit" },
  ] as const;

  const legalPageArbitrary = fc.constantFrom(...legalPages);
  const sourcePageArbitrary = fc.constantFrom(...sourcePages);

  it("should navigate back to the original page when clicking back button", () => {
    fc.assert(
      fc.property(
        legalPageArbitrary,
        sourcePageArbitrary,
        (legalPage, sourcePage) => {
          const { unmount } = render(
            <MemoryRouter
              initialEntries={[
                sourcePage.path,
                { pathname: legalPage.path, state: { from: sourcePage.path } },
              ]}
              initialIndex={1}
            >
              <Routes>
                <Route
                  path={legalPage.path}
                  element={<legalPage.Component />}
                />
                <Route
                  path={sourcePage.path}
                  element={
                    <div data-testid={`source-page-${sourcePage.name}`}>
                      Source Page
                    </div>
                  }
                />
              </Routes>
            </MemoryRouter>
          );

          const backButton = screen.getByRole("button", { name: /戻る/i });
          fireEvent.click(backButton);
          expect(
            screen.getByTestId(`source-page-${sourcePage.name}`)
          ).toBeInTheDocument();
          unmount();
        }
      ),
      { numRuns: 100 }
    );
  });

  it("should navigate to fallback '/' when no source page state is provided", () => {
    fc.assert(
      fc.property(legalPageArbitrary, (legalPage) => {
        const { unmount } = render(
          <MemoryRouter initialEntries={[legalPage.path]}>
            <Routes>
              <Route path={legalPage.path} element={<legalPage.Component />} />
              <Route
                path="/"
                element={<div data-testid="landing-page">Landing Page</div>}
              />
            </Routes>
          </MemoryRouter>
        );

        const backButton = screen.getByRole("button", { name: /戻る/i });
        fireEvent.click(backButton);
        expect(screen.getByTestId("landing-page")).toBeInTheDocument();
        unmount();
      }),
      { numRuns: 100 }
    );
  });
});
