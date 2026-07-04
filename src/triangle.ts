import { validateCommon, validateYStart } from "./internal/validate.js";
import { wrap01 } from "./internal/wrap.js";
import type { Lfo, TriangleOptions } from "./types.js";

/**
 * Returns a triangle wave bounded by `[yMin, yMax]` such that
 * `f(0) = yStart` (when `phase` is 0), initially moving in `direction`.
 */
export const triangle = ({
  yMin = -1,
  yMax = 1,
  period = 1,
  phase = 0,
  yStart = (yMin + yMax) / 2,
  direction = "up",
}: TriangleOptions = {}): Lfo => {
  validateCommon(yMin, yMax, period, phase);
  validateYStart(yStart, yMin, yMax);
  if (yMin === yMax) return () => yMin;
  const range = yMax - yMin;
  const s = (yStart - yMin) / range;
  const p0 = direction === "up" ? s / 2 : 1 - s / 2;
  return (t) => {
    const p = wrap01(t / period + phase + p0);
    return yMin + range * (p < 0.5 ? 2 * p : 2 - 2 * p);
  };
};
