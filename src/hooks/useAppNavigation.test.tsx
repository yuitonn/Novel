import { renderHook } from "@testing-library/react";
import { ReactNode } from "react";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useAppNavigation } from "./useAppNavigation";

const mockNavigate = vi.fn();

vi.mock("react-router", async () => {
  const actual = await vi.importActual("react-router");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe("useAppNavigation", () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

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

  describe("goToTerms", () => {
    it("should navigate to /terms with state containing from path", () => {
      const { result } = renderHook(() => useAppNavigation(), {
        wrapper: createWrapper(["/settings"]),
      });
      result.current.goToTerms();
      expect(mockNavigate).toHaveBeenCalledWith("/terms", {
        state: { from: "/settings" },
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
      result.current.goBack("/settings");
      expect(mockNavigate).toHaveBeenCalledWith("/settings");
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
});
