import { describe, expect, it } from "vitest";
import { sampleAndHold } from "./sampleAndHold.js";
import { linspace } from "./test-utils.js";

describe("sampleAndHold", () => {
  it("holds a single value within each cell", () => {
    const f = sampleAndHold({ seed: 7 });
    expect(f(0.1)).toBe(f(0.5));
    expect(f(0.5)).toBe(f(0.9));
    expect(f(-1.9)).toBe(f(-1.1));
  });

  it("changes across cells", () => {
    const f = sampleAndHold({ seed: 7 });
    const cells = Array.from({ length: 20 }, (_, k) => f(k + 0.5));
    const changes = cells.filter((v, k) => k > 0 && v !== cells[k - 1]);
    expect(changes.length).toBeGreaterThan(0);
  });

  it("is deterministic for identical options and diverges across seeds", () => {
    const a = sampleAndHold({ seed: 3 });
    const b = sampleAndHold({ seed: 3 });
    const c = sampleAndHold({ seed: 4 });
    const grid = linspace(-10, 10, 100);
    for (const t of grid) {
      expect(a(t)).toBe(b(t));
    }
    const maxDiff = Math.max(...grid.map((t) => Math.abs(a(t) - c(t))));
    expect(maxDiff).toBeGreaterThan(0.01);
  });

  it("stays within bounds", () => {
    const f = sampleAndHold({ yMin: 2, yMax: 5, period: 0.3, seed: 9 });
    for (const t of linspace(-50, 50, 1000)) {
      expect(f(t)).toBeGreaterThanOrEqual(2);
      expect(f(t)).toBeLessThanOrEqual(5);
    }
  });

  it("shifts by phase in cycles", () => {
    const base = sampleAndHold({ seed: 5 });
    const shifted = sampleAndHold({ seed: 5, phase: 0.5 });
    for (const t of [0.25, 1.25, -2.75]) {
      expect(shifted(t)).toBe(base(t + 0.5));
    }
  });
});
