import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { useAppNavigation } from "./useAppNavigation";
import { ReactNode } from "react";

// モックナビゲート関数
const mockNavigate = vi.fn();

// react-routerのモック
vi.mock("react-router", async () => {
  const actual = await vi.importActual("react-router");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

/**
 * useAppNavigation Unit Tests
 * Requirements: 9.1, 9.2, 9.3
 */
describe("useAppNavigation", () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  // ラッパーコンポーネント
  const createWrapper =
    (initialEntries: string[] = ["/"]) =>
    ({ children }: { children: ReactNode }) => (
      <MemoryRouter initialEntries={initialEntries}>{children}</MemoryRouter>
    );

  describe("goToLanding", () => {
    it("should navigate to /", () => {
      const { result } = renderHook(() => useAppNavigation(), {
        wrapper: createWrapper(),
      });

      result.current.goToLanding();

      expect(mockNavigate).toHaveBeenCalledWith("/");
    });
  });

  describe("goToAuth", () => {
    it("should navigate to /auth?mode=login when mode is login", () => {
      const { result } = renderHook(() => useAppNavigation(), {
        wrapper: createWrapper(),
      });

      result.current.goToAuth("login");

      expect(mockNavigate).toHaveBeenCalledWith("/auth?mode=login");
    });

    it("should navigate to /auth?mode=signup when mode is signup", () => {
      const { result } = renderHook(() => useAppNavigation(), {
        wrapper: createWrapper(),
      });

      result.current.goToAuth("signup");

      expect(mockNavigate).toHaveBeenCalledWith("/auth?mode=signup");
    });
  });

  describe("goToPricing", () => {
    it("should navigate to /pricing", () => {
      const { result } = renderHook(() => useAppNavigation(), {
        wrapper: createWrapper(),
      });

      result.current.goToPricing();

      expect(mockNavigate).toHaveBeenCalledWith("/pricing");
    });
  });

  describe("goToCheckout", () => {
    it("should navigate to /checkout?plan=monthly with card payment", () => {
      const { result } = renderHook(() => useAppNavigation(), {
        wrapper: createWrapper(),
      });

      result.current.goToCheckout("monthly", "card");

      expect(mockNavigate).toHaveBeenCalledWith("/checkout?plan=monthly");
    });

    it("should navigate to /checkout?plan=lifetime with card payment", () => {
      const { result } = renderHook(() => useAppNavigation(), {
        wrapper: createWrapper(),
      });

      result.current.goToCheckout("lifetime", "card");

      expect(mockNavigate).toHaveBeenCalledWith("/checkout?plan=lifetime");
    });

    it("should navigate to /checkout/paypay?plan=monthly with paypay payment", () => {
      const { result } = renderHook(() => useAppNavigation(), {
        wrapper: createWrapper(),
      });

      result.current.goToCheckout("monthly", "paypay");

      expect(mockNavigate).toHaveBeenCalledWith("/checkout/paypay?plan=monthly");
    });

    it("should default to card payment when method is not specified", () => {
      const { result } = renderHook(() => useAppNavigation(), {
        wrapper: createWrapper(),
      });

      result.current.goToCheckout("monthly");

      expect(mockNavigate).toHaveBeenCalledWith("/checkout?plan=monthly");
    });
  });

  describe("goToFeature", () => {
    it("should navigate to /features/projector", () => {
      const { result } = renderHook(() => useAppNavigation(), {
        wrapper: createWrapper(),
      });

      result.current.goToFeature("projector");

      expect(mockNavigate).toHaveBeenCalledWith("/features/projector");
    });

    it("should navigate to /features/hobbit", () => {
      const { result } = renderHook(() => useAppNavigation(), {
        wrapper: createWrapper(),
      });

      result.current.goToFeature("hobbit");

      expect(mockNavigate).toHaveBeenCalledWith("/features/hobbit");
    });
  });

  describe("goToTerms", () => {
    it("should navigate to /terms with state containing from path", () => {
      const { result } = renderHook(() => useAppNavigation(), {
        wrapper: createWrapper(["/pricing"]),
      });

      result.current.goToTerms();

      expect(mockNavigate).toHaveBeenCalledWith("/terms", {
        state: { from: "/pricing" },
      });
    });
  });

  describe("goToPrivacy", () => {
    it("should navigate to /privacy with state containing from path", () => {
      const { result } = renderHook(() => useAppNavigation(), {
        wrapper: createWrapper(["/auth"]),
      });

      result.current.goToPrivacy();

      expect(mockNavigate).toHaveBeenCalledWith("/privacy", {
        state: { from: "/auth" },
      });
    });
  });

  describe("goToApp", () => {
    it("should navigate to /app", () => {
      const { result } = renderHook(() => useAppNavigation(), {
        wrapper: createWrapper(),
      });

      result.current.goToApp();

      expect(mockNavigate).toHaveBeenCalledWith("/app");
    });
  });

  describe("goBack", () => {
    it("should navigate to fallback when no state.from exists", () => {
      const { result } = renderHook(() => useAppNavigation(), {
        wrapper: createWrapper(),
      });

      result.current.goBack();

      expect(mockNavigate).toHaveBeenCalledWith("/");
    });

    it("should navigate to custom fallback when provided", () => {
      const { result } = renderHook(() => useAppNavigation(), {
        wrapper: createWrapper(),
      });

      result.current.goBack("/pricing");

      expect(mockNavigate).toHaveBeenCalledWith("/pricing");
    });
  });

  describe("getAuthMode", () => {
    it("should return login when mode=login in URL", () => {
      const { result } = renderHook(() => useAppNavigation(), {
        wrapper: createWrapper(["/auth?mode=login"]),
      });

      expect(result.current.getAuthMode()).toBe("login");
    });

    it("should return signup when mode=signup in URL", () => {
      const { result } = renderHook(() => useAppNavigation(), {
        wrapper: createWrapper(["/auth?mode=signup"]),
      });

      expect(result.current.getAuthMode()).toBe("signup");
    });

    it("should return null when no mode in URL", () => {
      const { result } = renderHook(() => useAppNavigation(), {
        wrapper: createWrapper(["/auth"]),
      });

      expect(result.current.getAuthMode()).toBeNull();
    });
  });

  describe("getPlan", () => {
    it("should return monthly when plan=monthly in URL", () => {
      const { result } = renderHook(() => useAppNavigation(), {
        wrapper: createWrapper(["/checkout?plan=monthly"]),
      });

      expect(result.current.getPlan()).toBe("monthly");
    });

    it("should return lifetime when plan=lifetime in URL", () => {
      const { result } = renderHook(() => useAppNavigation(), {
        wrapper: createWrapper(["/checkout?plan=lifetime"]),
      });

      expect(result.current.getPlan()).toBe("lifetime");
    });

    it("should return null when no plan in URL", () => {
      const { result } = renderHook(() => useAppNavigation(), {
        wrapper: createWrapper(["/checkout"]),
      });

      expect(result.current.getPlan()).toBeNull();
    });
  });
});
