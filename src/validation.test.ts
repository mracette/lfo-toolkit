import { describe, expect, it } from "vitest";
import { noise } from "./noise.js";
import { sampleAndHold } from "./sampleAndHold.js";
import { sawtooth } from "./sawtooth.js";
import { sine } from "./sine.js";
import { square } from "./square.js";
import { triangle } from "./triangle.js";
import type { BaseLfoOptions, Lfo } from "./types.js";

const factories: [string, (options?: BaseLfoOptions) => Lfo][] = [
  ["sine", sine],
  ["triangle", triangle],
  ["sawtooth", sawtooth],
  ["square", square],
  ["noise", noise],
  ["sampleAndHold", sampleAndHold],
];

describe.each(factories)("%s", (_name, factory) => {
  it("throws when yMin > yMax", () => {
    expect(() => factory({ yMin: 1, yMax: 0 })).toThrow("yMin must be <= yMax");
  });

  it("throws for non-finite bounds", () => {
    expect(() => factory({ yMin: NaN })).toThrow("must be finite");
    expect(() => factory({ yMax: Infinity })).toThrow("must be finite");
  });

  it.each([0, -1, Infinity, NaN])("throws for period %s", (period) => {
    expect(() => factory({ period })).toThrow("period must be a finite");
  });

  it("throws for non-finite phase", () => {
    expect(() => factory({ phase: Infinity })).toThrow("phase must be finite");
  });

  it("returns a constant when yMin equals yMax", () => {
    const f = factory({ yMin: 3, yMax: 3 });
    for (const t of [0, 0.37, -12.5, 1e6]) {
      expect(f(t)).toBe(3);
    }
  });
});

describe.each([
  ["sine", sine],
  ["triangle", triangle],
  ["sawtooth", sawtooth],
] as const)("%s", (_name, factory) => {
  it("throws when yStart is outside the bounds", () => {
    expect(() => factory({ yMin: 0, yMax: 5, yStart: -1 })).toThrow(
      "yStart must be within"
    );
    expect(() => factory({ yMin: 0, yMax: 5, yStart: 5.1 })).toThrow(
      "yStart must be within"
    );
    expect(() => factory({ yStart: NaN })).toThrow("yStart must be within");
  });
});

describe("square", () => {
  it.each([-0.1, 1.1, NaN])("throws for dutyCycle %s", (dutyCycle) => {
    expect(() => square({ dutyCycle })).toThrow("dutyCycle must be within");
  });
});
