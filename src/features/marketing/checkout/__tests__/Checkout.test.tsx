import { render, screen } from "@testing-library/react";
import * as fc from "fast-check";
import { MemoryRouter, Route, Routes } from "react-router";
import { describe, expect, it } from "vitest";
import { CheckoutFeature, PayPayCheckoutFeature } from "../index";

/**
 * CheckoutFeature Tests
 * Requirements: 5.1, 5.3, 5.4
 * MVP: 課金・決済機能は一旦除外
 */
describe.skip("CheckoutFeature", () => {
  it("should render with monthly plan", () => {
    render(
      <MemoryRouter initialEntries={["/checkout?plan=monthly"]}>
        <Routes>
          <Route path="/checkout" element={<CheckoutFeature />} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByText("お支払い情報")).toBeInTheDocument();
    expect(screen.getByText("月額プラン")).toBeInTheDocument();
    expect(screen.getByText("¥200")).toBeInTheDocument();
  });

  it("should render with lifetime plan", () => {
    render(
      <MemoryRouter initialEntries={["/checkout?plan=lifetime"]}>
        <Routes>
          <Route path="/checkout" element={<CheckoutFeature />} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByText("お支払い情報")).toBeInTheDocument();
    expect(screen.getByText("買い切りプラン")).toBeInTheDocument();
    expect(screen.getByText("¥3,500")).toBeInTheDocument();
  });

  it('should redirect to "/pricing" when plan parameter is missing', () => {
    render(
      <MemoryRouter initialEntries={["/checkout"]}>
        <Routes>
          <Route path="/checkout" element={<CheckoutFeature />} />
          <Route path="/pricing" element={<div>Pricing Page</div>} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByText("Pricing Page")).toBeInTheDocument();
  });
});

/**
 * PayPayCheckoutFeature Tests
 * Requirements: 5.2, 5.3, 5.4
 * MVP: 課金・決済機能は一旦除外
 */
describe.skip("PayPayCheckoutFeature", () => {
  it("should render with monthly plan", () => {
    render(
      <MemoryRouter initialEntries={["/checkout/paypay?plan=monthly"]}>
        <Routes>
          <Route path="/checkout/paypay" element={<PayPayCheckoutFeature />} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByText("PayPay決済")).toBeInTheDocument();
    expect(screen.getByText("月額プラン")).toBeInTheDocument();
    expect(screen.getByText("¥200")).toBeInTheDocument();
  });

  it("should render with lifetime plan", () => {
    render(
      <MemoryRouter initialEntries={["/checkout/paypay?plan=lifetime"]}>
        <Routes>
          <Route path="/checkout/paypay" element={<PayPayCheckoutFeature />} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByText("PayPay決済")).toBeInTheDocument();
    expect(screen.getByText("買い切りプラン")).toBeInTheDocument();
    expect(screen.getByText("¥3,500")).toBeInTheDocument();
  });

  it('should redirect to "/pricing" when plan parameter is missing', () => {
    render(
      <MemoryRouter initialEntries={["/checkout/paypay"]}>
        <Routes>
          <Route path="/checkout/paypay" element={<PayPayCheckoutFeature />} />
          <Route path="/pricing" element={<div>Pricing Page</div>} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByText("Pricing Page")).toBeInTheDocument();
  });
});

/**
 * Property 5: Query Parameter Preservation
 * **Validates: Requirements 5.3**
 * MVP: 課金・決済機能は一旦除外
 */
describe.skip("Property 5: Query Parameter Preservation", () => {
  const planArbitrary = fc.constantFrom("monthly", "lifetime") as fc.Arbitrary<
    "monthly" | "lifetime"
  >;
  const planInfo = {
    monthly: { name: "月額プラン", price: "¥200" },
    lifetime: { name: "買い切りプラン", price: "¥3,500" },
  };

  it("should preserve and display correct plan info for CheckoutFeature", () => {
    fc.assert(
      fc.property(planArbitrary, (plan) => {
        const { unmount } = render(
          <MemoryRouter initialEntries={[`/checkout?plan=${plan}`]}>
            <Routes>
              <Route path="/checkout" element={<CheckoutFeature />} />
            </Routes>
          </MemoryRouter>
        );
        const expectedPlan = planInfo[plan];
        expect(screen.getByText(expectedPlan.name)).toBeInTheDocument();
        expect(screen.getByText(expectedPlan.price)).toBeInTheDocument();
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it("should preserve and display correct plan info for PayPayCheckoutFeature", () => {
    fc.assert(
      fc.property(planArbitrary, (plan) => {
        const { unmount } = render(
          <MemoryRouter initialEntries={[`/checkout/paypay?plan=${plan}`]}>
            <Routes>
              <Route
                path="/checkout/paypay"
                element={<PayPayCheckoutFeature />}
              />
            </Routes>
          </MemoryRouter>
        );
        const expectedPlan = planInfo[plan];
        expect(screen.getByText(expectedPlan.name)).toBeInTheDocument();
        expect(screen.getByText(expectedPlan.price)).toBeInTheDocument();
        unmount();
      }),
      { numRuns: 100 }
    );
  });
});
