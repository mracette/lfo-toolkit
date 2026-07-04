import { describe, expect, it } from "vitest";
import { sine } from "./sine.js";
import { linspace } from "./test-utils.js";

describe("sine", () => {
  it("matches quarter-cycle values with default options", () => {
    const f = sine();
    expect(f(0)).toBeCloseTo(0);
    expect(f(0.25)).toBeCloseTo(1);
    expect(f(0.5)).toBeCloseTo(0);
    expect(f(0.75)).toBeCloseTo(-1);
    expect(f(1)).toBeCloseTo(0);
  });

  it("starts at yStart in both directions, including the exact bounds", () => {
    for (const yStart of [2, 2.5, 4.5, 6.9, 7]) {
      for (const direction of ["up", "down"] as const) {
        const f = sine({ yMin: 2, yMax: 7, yStart, direction, period: 3 });
        expect(f(0)).toBeCloseTo(yStart, 9);
      }
    }
  });

  it("initially moves in the requested direction", () => {
    const up = sine({ yMin: 2, yMax: 7, yStart: 4, direction: "up" });
    const down = sine({ yMin: 2, yMax: 7, yStart: 4, direction: "down" });
    expect(up(1e-6)).toBeGreaterThan(up(0));
    expect(down(1e-6)).toBeLessThan(down(0));
  });

  it("repeats every period", () => {
    const f = sine({ yMin: -3, yMax: 3, yStart: 1, period: 2.5 });
    for (const t of [-1.2, 0, 0.61, 3.7]) {
      expect(f(t + 2.5)).toBeCloseTo(f(t), 9);
    }
  });

  it("stays within bounds across positive and negative time", () => {
    const f = sine({ yMin: 0.5, yMax: 1.5, yStart: 1.5, period: 1.3 });
    for (const t of linspace(-3.7, 6.3, 1000)) {
      expect(f(t)).toBeGreaterThanOrEqual(0.5 - 1e-9);
      expect(f(t)).toBeLessThanOrEqual(1.5 + 1e-9);
    }
  });

  it("shifts by phase in cycles", () => {
    const base = sine({ period: 2 });
    const shifted = sine({ period: 2, phase: 0.25 });
    expect(shifted(0)).toBeCloseTo(base(0.5), 9);
    expect(shifted(1.1)).toBeCloseTo(base(1.6), 9);
  });
});
