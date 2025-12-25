import { render, screen } from "@testing-library/react";
import * as fc from "fast-check";
import { MemoryRouter, Route, Routes } from "react-router";
import { describe, expect, it } from "vitest";
import { CheckoutPage } from "./CheckoutPage";
import { PayPayCheckoutPage } from "./PayPayCheckoutPage";

/**
 * CheckoutPage Routing Tests
 * Requirements: 5.1, 5.3, 5.4, 5.5
 */
describe("CheckoutPage Routing", () => {
  it('should render CheckoutPage when visiting "/checkout?plan=monthly"', () => {
    render(
      <MemoryRouter initialEntries={["/checkout?plan=monthly"]}>
        <Routes>
          <Route path="/checkout" element={<CheckoutPage />} />
        </Routes>
      </MemoryRouter>
    );

    // CheckoutPageの主要な要素が表示されていることを確認
    expect(screen.getByText("お支払い情報")).toBeInTheDocument();
    expect(screen.getByText("月額プラン")).toBeInTheDocument();
    expect(screen.getByText("¥200")).toBeInTheDocument();
  });

  it('should render CheckoutPage when visiting "/checkout?plan=lifetime"', () => {
    render(
      <MemoryRouter initialEntries={["/checkout?plan=lifetime"]}>
        <Routes>
          <Route path="/checkout" element={<CheckoutPage />} />
        </Routes>
      </MemoryRouter>
    );

    // CheckoutPageの主要な要素が表示されていることを確認
    expect(screen.getByText("お支払い情報")).toBeInTheDocument();
    expect(screen.getByText("買い切りプラン")).toBeInTheDocument();
    expect(screen.getByText("¥3,500")).toBeInTheDocument();
  });

  it('should redirect to "/pricing" when plan parameter is missing', () => {
    render(
      <MemoryRouter initialEntries={["/checkout"]}>
        <Routes>
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/pricing" element={<div>Pricing Page</div>} />
        </Routes>
      </MemoryRouter>
    );

    // planパラメータがない場合は料金ページへリダイレクト
    expect(screen.getByText("Pricing Page")).toBeInTheDocument();
  });
});

/**
 * PayPayCheckoutPage Routing Tests
 * Requirements: 5.2, 5.3, 5.4, 5.5
 */
describe("PayPayCheckoutPage Routing", () => {
  it('should render PayPayCheckoutPage when visiting "/checkout/paypay?plan=monthly"', () => {
    render(
      <MemoryRouter initialEntries={["/checkout/paypay?plan=monthly"]}>
        <Routes>
          <Route path="/checkout/paypay" element={<PayPayCheckoutPage />} />
        </Routes>
      </MemoryRouter>
    );

    // PayPayCheckoutPageの主要な要素が表示されていることを確認
    expect(screen.getByText("PayPay決済")).toBeInTheDocument();
    expect(screen.getByText("月額プラン")).toBeInTheDocument();
    expect(screen.getByText("¥200")).toBeInTheDocument();
  });

  it('should render PayPayCheckoutPage when visiting "/checkout/paypay?plan=lifetime"', () => {
    render(
      <MemoryRouter initialEntries={["/checkout/paypay?plan=lifetime"]}>
        <Routes>
          <Route path="/checkout/paypay" element={<PayPayCheckoutPage />} />
        </Routes>
      </MemoryRouter>
    );

    // PayPayCheckoutPageの主要な要素が表示されていることを確認
    expect(screen.getByText("PayPay決済")).toBeInTheDocument();
    expect(screen.getByText("買い切りプラン")).toBeInTheDocument();
    expect(screen.getByText("¥3,500")).toBeInTheDocument();
  });

  it('should redirect to "/pricing" when plan parameter is missing', () => {
    render(
      <MemoryRouter initialEntries={["/checkout/paypay"]}>
        <Routes>
          <Route path="/checkout/paypay" element={<PayPayCheckoutPage />} />
          <Route path="/pricing" element={<div>Pricing Page</div>} />
        </Routes>
      </MemoryRouter>
    );

    // planパラメータがない場合は料金ページへリダイレクト
    expect(screen.getByText("Pricing Page")).toBeInTheDocument();
  });
});

/**
 * Property 5: Query Parameter Preservation
 * For any navigation to /checkout or /checkout/paypay with a plan parameter,
 * the CheckoutPage SHALL receive and display the correct plan information.
 * **Validates: Requirements 5.3, 9.1**
 *
 * Feature: react-router-migration, Property 5: Query Parameter Preservation
 */
describe("Property 5: Query Parameter Preservation", () => {
  const planArbitrary = fc.constantFrom("monthly", "lifetime") as fc.Arbitrary<
    "monthly" | "lifetime"
  >;

  const planInfo = {
    monthly: { name: "月額プラン", price: "¥200" },
    lifetime: { name: "買い切りプラン", price: "¥3,500" },
  };

  it("should preserve and display correct plan info for CheckoutPage", () => {
    fc.assert(
      fc.property(planArbitrary, (plan) => {
        const { unmount } = render(
          <MemoryRouter initialEntries={[`/checkout?plan=${plan}`]}>
            <Routes>
              <Route path="/checkout" element={<CheckoutPage />} />
            </Routes>
          </MemoryRouter>
        );

        // プラン名と価格が正しく表示されていることを確認
        const expectedPlan = planInfo[plan];
        expect(screen.getByText(expectedPlan.name)).toBeInTheDocument();
        expect(screen.getByText(expectedPlan.price)).toBeInTheDocument();

        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it("should preserve and display correct plan info for PayPayCheckoutPage", () => {
    fc.assert(
      fc.property(planArbitrary, (plan) => {
        const { unmount } = render(
          <MemoryRouter initialEntries={[`/checkout/paypay?plan=${plan}`]}>
            <Routes>
              <Route path="/checkout/paypay" element={<PayPayCheckoutPage />} />
            </Routes>
          </MemoryRouter>
        );

        // プラン名と価格が正しく表示されていることを確認
        const expectedPlan = planInfo[plan];
        expect(screen.getByText(expectedPlan.name)).toBeInTheDocument();
        expect(screen.getByText(expectedPlan.price)).toBeInTheDocument();

        unmount();
      }),
      { numRuns: 100 }
    );
  });
});
