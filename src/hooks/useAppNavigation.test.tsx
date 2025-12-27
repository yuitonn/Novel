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

  describe("goToLogin", () => {
    it("should navigate to /auth/login", () => {
      const { result } = renderHook(() => useAppNavigation(), {
        wrapper: createWrapper(),
      });
      result.current.goToLogin();
      expect(mockNavigate).toHaveBeenCalledWith("/auth/login");
    });
  });

  describe("goToSignup", () => {
    it("should navigate to /auth/signup", () => {
      const { result } = renderHook(() => useAppNavigation(), {
        wrapper: createWrapper(),
      });
      result.current.goToSignup();
      expect(mockNavigate).toHaveBeenCalledWith("/auth/signup");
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
        wrapper: createWrapper(["/auth/login"]),
      });
      result.current.goToPrivacy();
      expect(mockNavigate).toHaveBeenCalledWith("/privacy", {
        state: { from: "/auth/login" },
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
});
