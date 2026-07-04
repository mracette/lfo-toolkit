/** Wraps x into [0, 1), correct for negative inputs. */
export const wrap01 = (x: number): number => ((x % 1) + 1) % 1;
