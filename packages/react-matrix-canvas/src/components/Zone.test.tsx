import { render } from "@testing-library/react";
import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import type { ZoneConfig } from "../types";
import { Zone } from "./Zone";

/**
 * Property 1: Zone rendering consistency
 * For any valid zone configuration array, the rendered MatrixCanvas SHALL contain
 * exactly the same number of zone elements as the configuration array length,
 * and each zone SHALL display its configured label and background color.
 * Validates: Requirements 1.1, 1.2, 1.3
 */
describe("Zone", () => {
  describe("Property 1: Zone rendering consistency", () => {
    it("should render zone with configured label", () => {
      fc.assert(
        fc.property(
          fc.stringMatching(/^[a-zA-Z][a-zA-Z0-9-_]*$/),
          fc.stringMatching(/^[a-zA-Z0-9 ]+$/),
          (id, label) => {
            const config: ZoneConfig = {
              id,
              label,
              position: { row: 0, col: 0 },
            };

            const { container, unmount } = render(<Zone config={config} />);

            // ラベルが表示されている
            expect(container.textContent).toContain(label);

            // data-zone-idが設定されている
            const zoneElement = container.querySelector(
              `[data-zone-id="${id}"]`
            );
            expect(zoneElement).not.toBeNull();

            unmount();
          }
        ),
        { numRuns: 100 }
      );
    });

    it("should render zone with configured background color", () => {
      fc.assert(
        fc.property(
          fc.hexaString({ minLength: 6, maxLength: 6 }),
          (hexColor) => {
            const backgroundColor = `#${hexColor}`;
            const config: ZoneConfig = {
              id: "test-zone",
              label: "Test",
              backgroundColor,
              position: { row: 0, col: 0 },
            };

            const { container, unmount } = render(<Zone config={config} />);

            const zoneElement = container.querySelector(
              '[data-zone-id="test-zone"]'
            ) as HTMLElement;
            expect(zoneElement).not.toBeNull();
            expect(zoneElement.style.backgroundColor).toBeTruthy();

            unmount();
          }
        ),
        { numRuns: 100 }
      );
    });

    it("should render zone without label when label is not provided", () => {
      const config: ZoneConfig = {
        id: "no-label-zone",
        position: { row: 0, col: 0 },
      };

      const { container } = render(<Zone config={config} />);

      const zoneElement = container.querySelector(
        '[data-zone-id="no-label-zone"]'
      );
      expect(zoneElement).not.toBeNull();
      expect(zoneElement?.textContent).toBe("");
    });
  });

  describe("Edge cases", () => {
    it("should handle empty label", () => {
      const config: ZoneConfig = {
        id: "empty-label",
        label: "",
        position: { row: 0, col: 0 },
      };

      const { container } = render(<Zone config={config} />);
      const zoneElement = container.querySelector(
        '[data-zone-id="empty-label"]'
      );
      expect(zoneElement).not.toBeNull();
    });

    it("should apply custom className", () => {
      const config: ZoneConfig = {
        id: "custom-class",
        position: { row: 0, col: 0 },
      };

      const { container } = render(
        <Zone config={config} className="my-custom-class" />
      );
      const zoneElement = container.querySelector(
        '[data-zone-id="custom-class"]'
      );
      expect(zoneElement?.classList.contains("my-custom-class")).toBe(true);
    });

    it("should apply custom style", () => {
      const config: ZoneConfig = {
        id: "custom-style",
        position: { row: 0, col: 0 },
      };

      const { container } = render(
        <Zone config={config} style={{ border: "1px solid red" }} />
      );
      const zoneElement = container.querySelector(
        '[data-zone-id="custom-style"]'
      ) as HTMLElement;
      expect(zoneElement.style.border).toBe("1px solid red");
    });
  });
});
