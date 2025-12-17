import React from "react";
import { useState } from "react";
import { LandingPage } from "./components/pages/LandingPage";
import { AuthPage } from "./components/pages/AuthPage";
import { PricingPage } from "./components/pages/PricingPage";
import { CheckoutPage } from "./components/pages/CheckoutPage";
import { PayPayCheckoutPage } from "./components/pages/PayPayCheckoutPage";
import { TermsOfServicePage } from "./components/pages/TermsOfServicePage";
import { PrivacyPolicyPage } from "./components/pages/PrivacyPolicyPage";
import {
  ProjectorPage,
  HobbitPage,
  DesignPage,
  NovelFeaturePage,
} from "./components/pages/FeaturePages";
import { MainApp } from "./components/pages/MainApp";

type AppState =
  | "landing"
  | "auth"
  | "pricing"
  | "checkout"
  | "paypay-checkout"
  | "terms"
  | "privacy"
  | "app"
  | "feature-projector"
  | "feature-hobbit"
  | "feature-design"
  | "feature-novel";

export default function App() {
  const [appState, setAppState] = useState<AppState>("landing");
  const [selectedPlan, setSelectedPlan] = useState<
    "monthly" | "lifetime" | null
  >(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<
    "card" | "paypay" | null
  >(null);
  const [isExistingUser, setIsExistingUser] = useState(false);
  const [previousState, setPreviousState] = useState<AppState>("landing");

  if (appState === "landing") {
    return (
      <LandingPage
        onGetStarted={() => {
          setIsExistingUser(false); // New user signup flow
          setAppState("auth"); // Go to auth page first
        }}
        onLogin={() => {
          setIsExistingUser(true); // Existing user login flow
          setAppState("auth");
        }}
        onViewFeature={(feature) =>
          setAppState(`feature-${feature}` as AppState)
        }
        onViewTerms={() => {
          setPreviousState("landing");
          setAppState("terms");
        }}
        onViewPrivacy={() => {
          setPreviousState("landing");
          setAppState("privacy");
        }}
      />
    );
  }

  if (appState === "pricing") {
    return (
      <PricingPage
        onSelectPlan={(plan, paymentMethod) => {
          setSelectedPlan(plan);
          setSelectedPaymentMethod(paymentMethod || "card");
          if (paymentMethod === "paypay") {
            setAppState("paypay-checkout");
          } else {
            setAppState("checkout");
          }
        }}
        onBack={() => setAppState("landing")}
      />
    );
  }

  if (appState === "checkout" && selectedPlan) {
    return (
      <CheckoutPage
        plan={selectedPlan}
        onComplete={() => setAppState("app")}
        onBack={() => setAppState("pricing")}
        onViewTerms={() => {
          setPreviousState("checkout");
          setAppState("terms");
        }}
        onViewPrivacy={() => {
          setPreviousState("checkout");
          setAppState("privacy");
        }}
      />
    );
  }

  if (appState === "paypay-checkout" && selectedPlan) {
    return (
      <PayPayCheckoutPage
        plan={selectedPlan}
        onComplete={() => setAppState("app")}
        onBack={() => setAppState("pricing")}
        onViewTerms={() => {
          setPreviousState("paypay-checkout");
          setAppState("terms");
        }}
        onViewPrivacy={() => {
          setPreviousState("paypay-checkout");
          setAppState("privacy");
        }}
      />
    );
  }

  if (appState === "auth") {
    return (
      <AuthPage
        onBack={() => setAppState("landing")}
        defaultMode={isExistingUser ? "login" : "signup"}
        onLogin={() => {
          // ログインした場合は常にアプリへ（購入済みユーザー）
          setAppState("app");
        }}
        onSignup={() => {
          // 新規登録の場合は料金プランへ
          setAppState("pricing");
        }}
      />
    );
  }

  if (appState === "feature-projector") {
    return (
      <ProjectorPage
        onBack={() => setAppState("landing")}
        onGetStarted={() => setAppState("auth")}
      />
    );
  }

  if (appState === "feature-hobbit") {
    return (
      <HobbitPage
        onBack={() => setAppState("landing")}
        onGetStarted={() => setAppState("auth")}
      />
    );
  }

  if (appState === "feature-design") {
    return (
      <DesignPage
        onBack={() => setAppState("landing")}
        onGetStarted={() => setAppState("auth")}
      />
    );
  }

  if (appState === "feature-novel") {
    return (
      <NovelFeaturePage
        onBack={() => setAppState("landing")}
        onGetStarted={() => setAppState("auth")}
      />
    );
  }

  if (appState === "terms") {
    return <TermsOfServicePage onBack={() => setAppState(previousState)} />;
  }

  if (appState === "privacy") {
    return <PrivacyPolicyPage onBack={() => setAppState(previousState)} />;
  }

  return <MainApp onLogout={() => setAppState("landing")} />;
}
