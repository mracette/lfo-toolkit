import { validateCommon, validateYStart } from "./internal/validate.js";
import type { Lfo, SineOptions } from "./types.js";

const TAU = 2 * Math.PI;

/**
 * Returns a sine wave bounded by `[yMin, yMax]` such that `f(0) = yStart`
 * (when `phase` is 0), initially moving in `direction`.
 */
export const sine = ({
  yMin = -1,
  yMax = 1,
  period = 1,
  phase = 0,
  yStart = (yMin + yMax) / 2,
  direction = "up",
}: SineOptions = {}): Lfo => {
  validateCommon(yMin, yMax, period, phase);
  validateYStart(yStart, yMin, yMax);
  if (yMin === yMax) return () => yMin;
  const average = (yMin + yMax) / 2;
  const amplitude = (yMax - yMin) / 2;
  // Clamp so rounding near yStart = yMin/yMax can't push asin's input past ±1.
  const s = Math.max(-1, Math.min(1, (yStart - average) / amplitude));
  const theta = direction === "up" ? Math.asin(s) : Math.PI - Math.asin(s);
  return (t) =>
    average + amplitude * Math.sin(TAU * (t / period + phase) + theta);
};
