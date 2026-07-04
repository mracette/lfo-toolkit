import { hashUnit } from "./internal/hash.js";
import { validateCommon } from "./internal/validate.js";
import type { Lfo, NoiseOptions } from "./types.js";

/**
 * Returns smooth value noise bounded by `[yMin, yMax]`: random control
 * values every `period`, interpolated with a quintic smoothstep. Output is
 * deterministic for identical options and interpolates values in [0, 1), so
 * it rarely touches the exact bounds.
 */
export const noise = ({
  yMin = -1,
  yMax = 1,
  period = 1,
  phase = 0,
  seed = 0,
}: NoiseOptions = {}): Lfo => {
  validateCommon(yMin, yMax, period, phase);
  if (yMin === yMax) return () => yMin;
  const range = yMax - yMin;
  return (t) => {
    const x = t / period + phase;
    const i = Math.floor(x);
    const p = x - i;
    const eased = p * p * p * (p * (p * 6 - 15) + 10);
    const a = hashUnit(seed, i);
    const b = hashUnit(seed, i + 1);
    return yMin + range * (a + (b - a) * eased);
  };
};
