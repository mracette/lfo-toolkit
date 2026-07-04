import { describe, expect, it } from "vitest";
import { hashUnit } from "./internal/hash.js";
import { noise } from "./noise.js";
import { linspace } from "./test-utils.js";

describe("noise", () => {
  it("is deterministic for identical options", () => {
    const a = noise({ yMin: 2, yMax: 5, period: 0.7, seed: 42 });
    const b = noise({ yMin: 2, yMax: 5, period: 0.7, seed: 42 });
    for (const t of linspace(-10, 10, 200)) {
      expect(a(t)).toBe(b(t));
    }
  });

  it("diverges across seeds", () => {
    const a = noise({ seed: 0 });
    const b = noise({ seed: 1 });
    const maxDiff = Math.max(
      ...linspace(-10, 10, 200).map((t) => Math.abs(a(t) - b(t)))
    );
    expect(maxDiff).toBeGreaterThan(0.01);
  });

  it("is continuous, including across cell boundaries", () => {
    const f = noise({ yMin: -1, yMax: 1, period: 0.5, seed: 7 });
    for (const t of linspace(-5, 5, 2000)) {
      expect(Math.abs(f(t + 1e-4) - f(t))).toBeLessThan(0.01);
    }
  });

  it("stays within bounds", () => {
    const f = noise({ yMin: 2, yMax: 5, period: 0.3, seed: 3 });
    for (const t of linspace(-50, 50, 2000)) {
      expect(f(t)).toBeGreaterThanOrEqual(2);
      expect(f(t)).toBeLessThanOrEqual(5);
    }
  });

  it("equals its hash-derived control value at cell boundaries", () => {
    const f = noise({ yMin: 2, yMax: 5, period: 0.5, seed: 42 });
    for (const k of [-3, -1, 0, 1, 4]) {
      expect(f(k * 0.5)).toBe(2 + 3 * hashUnit(42, k));
    }
  });
});
