import { validateCommon } from "./internal/validate.js";
import { wrap01 } from "./internal/wrap.js";
import type { Lfo, SquareOptions } from "./types.js";

/**
 * Returns a square wave that outputs only `yMin` and `yMax`, high-first:
 * each cycle starts at `yMax` and drops to `yMin` after `dutyCycle` of the
 * period.
 */
export const square = ({
  yMin = -1,
  yMax = 1,
  period = 1,
  phase = 0,
  dutyCycle = 0.5,
}: SquareOptions = {}): Lfo => {
  validateCommon(yMin, yMax, period, phase);
  if (!Number.isFinite(dutyCycle) || dutyCycle < 0 || dutyCycle > 1) {
    throw new Error(
      `lfo-toolkit: dutyCycle must be within [0, 1] (got ${dutyCycle})`
    );
  }
  if (yMin === yMax) return () => yMin;
  return (t) => (wrap01(t / period + phase) < dutyCycle ? yMax : yMin);
};
