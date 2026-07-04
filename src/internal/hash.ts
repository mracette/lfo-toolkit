/**
 * Deterministic hash of an integer coordinate to [0, 1). Coordinates alias
 * beyond ±2^31 because of the 32-bit operations.
 */
export const hashUnit = (seed: number, n: number): number => {
  let h = Math.imul(n ^ seed, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
};
