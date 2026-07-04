import { hashUnit } from "./internal/hash.js";
import { validateCommon } from "./internal/validate.js";
import type { Lfo, SampleAndHoldOptions } from "./types.js";

/**
 * Returns a stepped random wave: a deterministic random value in
 * `[yMin, yMax)` held for each `period`-sized cell.
 */
export const sampleAndHold = ({
  yMin = -1,
  yMax = 1,
  period = 1,
  phase = 0,
  seed = 0,
}: SampleAndHoldOptions = {}): Lfo => {
  validateCommon(yMin, yMax, period, phase);
  if (yMin === yMax) return () => yMin;
  const range = yMax - yMin;
  return (t) => yMin + range * hashUnit(seed, Math.floor(t / period + phase));
};
