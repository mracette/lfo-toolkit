import { describe, expect, it } from "vitest";
import { sawtooth } from "./sawtooth.js";
import { linspace } from "./test-utils.js";

describe("sawtooth", () => {
  it("ramps from yMin to yMax by default", () => {
    const f = sawtooth();
    expect(f(0)).toBe(-1);
    expect(f(0.5)).toBeCloseTo(0);
    expect(f(0.999)).toBeCloseTo(1, 2);
    expect(f(1)).toBe(-1);
  });

  it("ramps from yMax to yMin when direction is down", () => {
    const f = sawtooth({ direction: "down" });
    expect(f(0)).toBe(1);
    expect(f(0.5)).toBeCloseTo(0);
    expect(f(0.999)).toBeCloseTo(-1, 2);
  });

  it("starts at an interior yStart in both directions", () => {
    for (const yStart of [2.5, 4.5, 6.9]) {
      for (const direction of ["up", "down"] as const) {
        const f = sawtooth({ yMin: 2, yMax: 7, yStart, direction, period: 3 });
        expect(f(0)).toBeCloseTo(yStart, 9);
        const next = f(1e-6);
        if (direction === "up") {
          expect(next).toBeGreaterThan(f(0));
        } else {
          expect(next).toBeLessThan(f(0));
        }
      }
    }
  });

  it("treats yStart on the discontinuity as the opposite bound", () => {
    expect(sawtooth({ yStart: 1, direction: "up" })(0)).toBe(-1);
    expect(sawtooth({ yStart: -1, direction: "down" })(0)).toBe(1);
  });

  it("stays within bounds across positive and negative time", () => {
    const f = sawtooth({ yMin: -4, yMax: -1, yStart: -2, period: 1.7 });
    for (const t of linspace(-3.7, 6.3, 1000)) {
      expect(f(t)).toBeGreaterThanOrEqual(-4 - 1e-9);
      expect(f(t)).toBeLessThanOrEqual(-1 + 1e-9);
    }
  });

  it("shifts by phase in cycles", () => {
    const base = sawtooth({ period: 2 });
    const shifted = sawtooth({ period: 2, phase: 0.25 });
    expect(shifted(0)).toBeCloseTo(base(0.5), 9);
    expect(shifted(1.1)).toBeCloseTo(base(1.6), 9);
  });
});
