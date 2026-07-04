export const validateCommon = (
  yMin: number,
  yMax: number,
  period: number,
  phase: number
): void => {
  if (!Number.isFinite(yMin) || !Number.isFinite(yMax)) {
    throw new Error(
      `lfo-toolkit: yMin and yMax must be finite (got yMin=${yMin}, yMax=${yMax})`
    );
  }
  if (yMin > yMax) {
    throw new Error(
      `lfo-toolkit: yMin must be <= yMax (got yMin=${yMin}, yMax=${yMax})`
    );
  }
  if (!Number.isFinite(period) || period <= 0) {
    throw new Error(
      `lfo-toolkit: period must be a finite number > 0 (got ${period})`
    );
  }
  if (!Number.isFinite(phase)) {
    throw new Error(`lfo-toolkit: phase must be finite (got ${phase})`);
  }
};

export const validateYStart = (
  yStart: number,
  yMin: number,
  yMax: number
): void => {
  if (!Number.isFinite(yStart) || yStart < yMin || yStart > yMax) {
    throw new Error(
      `lfo-toolkit: yStart must be within [yMin, yMax] (got yStart=${yStart}, yMin=${yMin}, yMax=${yMax})`
    );
  }
};
