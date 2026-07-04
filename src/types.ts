export type Lfo = (t: number) => number;

export type Direction = "up" | "down";

export interface BaseLfoOptions {
  /**
   * The minimum output value.
   * @defaultValue -1
   */
  yMin?: number;
  /**
   * The maximum output value.
   * @defaultValue 1
   */
  yMax?: number;
  /**
   * The length of one cycle, in the caller's time units. For `noise`, the
   * width of one interpolation cell.
   * @defaultValue 1
   */
  period?: number;
  /**
   * Offset in cycles: `f(t)` equals the unshifted waveform evaluated at
   * `t + phase * period`.
   * @defaultValue 0
   */
  phase?: number;
}

/**
 * Options for waveforms whose starting value is configurable: `sine`,
 * `triangle`, and `sawtooth`.
 */
export interface ShapedLfoOptions extends BaseLfoOptions {
  /**
   * The value of `f(0)` when `phase` is 0. Must be within `[yMin, yMax]`.
   * @defaultValue See each waveform.
   */
  yStart?: number;
  /**
   * Whether the waveform initially rises or falls from `yStart`.
   * @defaultValue "up"
   */
  direction?: Direction;
}

export type SineOptions = ShapedLfoOptions;

export type TriangleOptions = ShapedLfoOptions;

export type SawtoothOptions = ShapedLfoOptions;

export interface SquareOptions extends BaseLfoOptions {
  /**
   * The fraction of each cycle spent at `yMax`. Must be within `[0, 1]`.
   * @defaultValue 0.5
   */
  dutyCycle?: number;
}

/** Options for the seeded random waveforms: `noise` and `sampleAndHold`. */
export interface SeededLfoOptions extends BaseLfoOptions {
  /**
   * Seed for the deterministic random source. Identical options always
   * produce identical output.
   * @defaultValue 0
   */
  seed?: number;
}

export type NoiseOptions = SeededLfoOptions;

export type SampleAndHoldOptions = SeededLfoOptions;
