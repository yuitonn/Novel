import type { Hobbit, HobbitAreaType } from "@/types";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { HobbitTooltip } from "./HobbitTooltip";

const createMockHobbit = (
  area: HobbitAreaType,
  status: Hobbit["status"] = "active"
): Hobbit => ({
  id: "test-id",
  projectId: "project-id",
  title: "Test Hobbit",
  description: "Test description",
  area,
  hasDesign: false,
  isLeft: false,
  status,
  createdAt: Date.now(),
  updatedAt: Date.now(),
});

const defaultProps = {
  position: { top: 100, left: 200 },
  onSelect: vi.fn(),
  onDelete: vi.fn(),
  onComplete: vi.fn(),
  onHoldDelete: vi.fn(),
  onMouseEnter: vi.fn(),
  onMouseLeave: vi.fn(),
};

describe("HobbitTooltip", () => {
  it("should render hobbit title", () => {
    const hobbit = createMockHobbit("design");
    render(<HobbitTooltip hobbit={hobbit} {...defaultProps} />);

    expect(screen.getByText("Test Hobbit")).toBeInTheDocument();
  });

  it("should render hobbit description", () => {
    const hobbit = createMockHobbit("design");
    render(<HobbitTooltip hobbit={hobbit} {...defaultProps} />);

    expect(screen.getByText("Test description")).toBeInTheDocument();
  });

  it("should show released badge when status is released", () => {
    const hobbit = createMockHobbit("design", "released");
    render(<HobbitTooltip hobbit={hobbit} {...defaultProps} />);

    expect(screen.getByText("リリース済")).toBeInTheDocument();
  });

  describe("area-specific buttons", () => {
    it("should render 詳細 and 削除 buttons for design area", () => {
      const hobbit = createMockHobbit("design");
      render(<HobbitTooltip hobbit={hobbit} {...defaultProps} />);

      expect(screen.getByText("詳細")).toBeInTheDocument();
      expect(screen.getByText("削除")).toBeInTheDocument();
    });

    it("should render 詳細 and 削除 buttons for action area", () => {
      const hobbit = createMockHobbit("action");
      render(<HobbitTooltip hobbit={hobbit} {...defaultProps} />);

      expect(screen.getByText("詳細")).toBeInTheDocument();
      expect(screen.getByText("削除")).toBeInTheDocument();
    });

    it("should render 削除 button for hold_delete area", () => {
      const hobbit = createMockHobbit("hold_delete");
      render(<HobbitTooltip hobbit={hobbit} {...defaultProps} />);

      // Should have single 削除 button (not 詳細)
      expect(screen.queryByText("詳細")).not.toBeInTheDocument();
      expect(screen.getByText("削除")).toBeInTheDocument();
    });

    it("should render リリース完了 and 削除する buttons for leave_action area", () => {
      const hobbit = createMockHobbit("leave_action");
      render(<HobbitTooltip hobbit={hobbit} {...defaultProps} />);

      expect(screen.getByText("リリース完了")).toBeInTheDocument();
      expect(screen.getByText("削除する")).toBeInTheDocument();
    });

    it("should render 完全完了 button for leave_action area when released", () => {
      const hobbit = createMockHobbit("leave_action", "released");
      render(<HobbitTooltip hobbit={hobbit} {...defaultProps} />);

      expect(screen.getByText("完全完了")).toBeInTheDocument();
    });
  });
});
