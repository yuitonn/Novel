import {
  CheckoutFeature,
  PayPayCheckoutFeature,
} from "@/features/marketing/checkout";
import { LandingFeature } from "@/features/marketing/landing";
import { PrivacyPolicy, TermsOfService } from "@/features/marketing/legal";
import { PricingFeature } from "@/features/marketing/pricing";
import { MarketingLayout } from "@/layouts";
import type { AppRouteObject } from "./types";

/**
 * マーケティングルート
 * ランディング、料金、利用規約等の公開ページ
 */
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
