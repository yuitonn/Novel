/**
 * Router type definitions for React Router v7 migration
 * These types support state passing between routes
 */

/**
 * State passed when navigating to legal pages (/terms, /privacy)
 * Used to remember the previous page for back navigation
 */
export type LegalPageState = {
  from: string; // 遷移元のパス
};

/**
 * State passed when navigating to checkout pages
 * Alternative to query parameters for plan information
 */
export type CheckoutState = {
  plan: "monthly" | "lifetime";
};

/**
 * State passed when navigating to auth page
 * Contains authentication mode and optional redirect destination
 */
export type AuthState = {
  mode: "login" | "signup";
  redirectTo?: string; // 認証後のリダイレクト先
};

/**
 * Valid feature page identifiers
 */
export type FeatureType = "projector" | "hobbit" | "design" | "novel";

/**
 * Valid plan types for checkout
 */
export type PlanType = "monthly" | "lifetime";

/**
 * Valid payment methods
 */
export type PaymentMethod = "card" | "paypay";

/**
 * Valid authentication modes
 */
export type AuthMode = "login" | "signup";
