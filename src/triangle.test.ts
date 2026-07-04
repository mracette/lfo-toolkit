import { describe, expect, it } from "vitest";
import { linspace } from "./test-utils.js";
import { triangle } from "./triangle.js";

describe("triangle", () => {
  it("matches quarter-cycle values with default options", () => {
    const f = triangle();
    expect(f(0)).toBeCloseTo(0);
    expect(f(0.25)).toBeCloseTo(1);
    expect(f(0.5)).toBeCloseTo(0);
    expect(f(0.75)).toBeCloseTo(-1);
    expect(f(1)).toBeCloseTo(0);
  });

  it("starts at yStart in both directions, including the exact bounds", () => {
    for (const yStart of [2, 2.5, 4.5, 6.9, 7]) {
      for (const direction of ["up", "down"] as const) {
        const f = triangle({ yMin: 2, yMax: 7, yStart, direction, period: 3 });
        expect(f(0)).toBeCloseTo(yStart, 9);
      }
    }
  });

  it("initially moves in the requested direction", () => {
    const up = triangle({ yMin: 2, yMax: 7, yStart: 4, direction: "up" });
    const down = triangle({ yMin: 2, yMax: 7, yStart: 4, direction: "down" });
    expect(up(1e-6)).toBeGreaterThan(up(0));
    expect(down(1e-6)).toBeLessThan(down(0));
  });

  it("is linear between inflection points", () => {
    const f = triangle();
    for (const [a, b] of [
      [0, 0.2],
      [0.3, 0.7],
      [0.8, 1.2],
    ]) {
      expect(f((a + b) / 2)).toBeCloseTo((f(a) + f(b)) / 2, 9);
    }
  });

  it("wraps correctly for negative time", () => {
    const f = triangle({ yMin: -2, yMax: 2, yStart: 1 });
    for (const t of [-0.1, -0.75, -3.4]) {
      expect(f(t)).toBeCloseTo(f(t + 4), 9);
    }
  });

  it("stays within bounds across positive and negative time", () => {
    const f = triangle({ yMin: 10, yMax: 20, yStart: 12, period: 0.9 });
    for (const t of linspace(-3.7, 6.3, 1000)) {
      expect(f(t)).toBeGreaterThanOrEqual(10 - 1e-9);
      expect(f(t)).toBeLessThanOrEqual(20 + 1e-9);
    }
  });

  it("shifts by phase in cycles", () => {
    const base = triangle({ period: 2 });
    const shifted = triangle({ period: 2, phase: 0.25 });
    expect(shifted(0)).toBeCloseTo(base(0.5), 9);
    expect(shifted(1.1)).toBeCloseTo(base(1.6), 9);
  });
});
