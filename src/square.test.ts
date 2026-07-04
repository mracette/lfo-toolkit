import { describe, expect, it } from "vitest";
import { square } from "./square.js";
import { linspace } from "./test-utils.js";

describe("square", () => {
  it("outputs exactly yMin or yMax", () => {
    const f = square({ yMin: 3, yMax: 8 });
    for (const t of linspace(-3.7, 6.3, 500)) {
      expect([3, 8]).toContain(f(t));
    }
  });

  it("is high-first for dutyCycle of the period", () => {
    const f = square({ dutyCycle: 0.25 });
    expect(f(0)).toBe(1);
    expect(f(0.24)).toBe(1);
    expect(f(0.25)).toBe(-1);
    expect(f(0.9)).toBe(-1);
    expect(f(1)).toBe(1);
  });

  it("is constant at dutyCycle extremes", () => {
    const low = square({ dutyCycle: 0 });
    const high = square({ dutyCycle: 1 });
    for (const t of [0, 0.3, 0.99, -1.6]) {
      expect(low(t)).toBe(-1);
      expect(high(t)).toBe(1);
    }
  });

  it("shifts by phase in cycles", () => {
    const base = square({ period: 2 });
    const shifted = square({ period: 2, phase: 0.5 });
    for (const t of [0, 0.25, 1.75]) {
      expect(shifted(t)).toBe(base(t + 1));
    }
  });

  it("wraps correctly for negative time", () => {
    const f = square();
    expect(f(-0.9)).toBe(f(0.1));
    expect(f(-0.4)).toBe(f(0.6));
  });
});
