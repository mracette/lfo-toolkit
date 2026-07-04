import { validateCommon, validateYStart } from "./internal/validate.js";
import { wrap01 } from "./internal/wrap.js";
import type { Lfo, SawtoothOptions } from "./types.js";

/**
 * Returns a sawtooth wave bounded by `[yMin, yMax]` such that
 * `f(0) = yStart` (when `phase` is 0), ramping in `direction`.
 *
 * `yStart` at the top of an "up" ramp (or the bottom of a "down" ramp) sits
 * exactly on the discontinuity, which is the same waveform as starting at the
 * opposite bound: `f(0)` returns the other bound.
 */
export const sawtooth = ({
  yMin = -1,
  yMax = 1,
  period = 1,
  phase = 0,
  direction = "up",
  yStart = direction === "up" ? yMin : yMax,
}: SawtoothOptions = {}): Lfo => {
  validateCommon(yMin, yMax, period, phase);
  validateYStart(yStart, yMin, yMax);
  if (yMin === yMax) return () => yMin;
  const range = yMax - yMin;
  const s = (yStart - yMin) / range;
  if (direction === "up") {
    return (t) => yMin + range * wrap01(t / period + phase + s);
  }
  return (t) => yMax - range * wrap01(t / period + phase + (1 - s));
};
