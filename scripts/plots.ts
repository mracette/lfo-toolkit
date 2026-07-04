import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  noise,
  sampleAndHold,
  sawtooth,
  sine,
  square,
  triangle,
  type Lfo,
} from "../src/index.js";

const GRID = "#80808055";
const ACCENT = "#e8590c";
const X_MAX = 2;

const mediaDir = join(dirname(fileURLToPath(import.meta.url)), "..", "media");

interface PlotSpec {
  name: string;
  label: string;
  fn: Lfo;
  period: number;
}

const specs: PlotSpec[] = [
  { name: "sine", label: "sine", fn: sine(), period: 1 },
  { name: "triangle", label: "triangle", fn: triangle(), period: 1 },
  { name: "sawtooth", label: "sawtooth", fn: sawtooth(), period: 1 },
  { name: "square", label: "square", fn: square(), period: 1 },
  {
    name: "noise",
    label: "noise",
    fn: noise({ period: 0.25, seed: 1 }),
    period: 0.25,
  },
  {
    name: "sample-and-hold",
    label: "sample &amp; hold",
    fn: sampleAndHold({ period: 0.25, seed: 2 }),
    period: 0.25,
  },
];

// Waveforms are plotted with the default [-1, 1] bounds.
const toY = (value: number, top: number, height: number): number =>
  top + ((1 - value) / 2) * height;

const polyline = (
  fn: Lfo,
  left: number,
  top: number,
  width: number,
  height: number,
  samples: number,
  strokeWidth: number
): string => {
  const points = Array.from({ length: samples }, (_, i) => {
    const t = (X_MAX * i) / (samples - 1);
    const x = left + (t / X_MAX) * width;
    const y = toY(fn(t), top, height);
    return `${x.toFixed(2)},${y.toFixed(2)}`;
  }).join(" ");
  return `<polyline points="${points}" fill="none" stroke="${ACCENT}" stroke-width="${strokeWidth}" stroke-linejoin="round" stroke-linecap="round"/>`;
};

const grid = (
  period: number,
  left: number,
  top: number,
  width: number,
  height: number
): string => {
  const lines: string[] = [];
  for (const value of [1, 0, -1]) {
    const y = toY(value, top, height).toFixed(2);
    lines.push(
      `<line x1="${left}" y1="${y}" x2="${left + width}" y2="${y}" stroke="${GRID}" stroke-width="1" stroke-dasharray="4 4"/>`
    );
  }
  for (let t = period; t < X_MAX; t += period) {
    const x = (left + (t / X_MAX) * width).toFixed(2);
    lines.push(
      `<line x1="${x}" y1="${top}" x2="${x}" y2="${top + height}" stroke="${GRID}" stroke-width="1"/>`
    );
  }
  return lines.join("\n  ");
};

const renderPlot = (spec: PlotSpec): string => {
  const width = 720;
  const height = 240;
  const pad = 16;
  const plotWidth = width - 2 * pad;
  const plotHeight = height - 2 * pad;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  ${grid(spec.period, pad, pad, plotWidth, plotHeight)}
  ${polyline(spec.fn, pad, pad, plotWidth, plotHeight, 768, 2.5)}
</svg>
`;
};

const renderHero = (): string => {
  const width = 720;
  const height = 360;
  const cellWidth = width / 3;
  const cellHeight = height / 2;
  const pad = 24;
  const labelHeight = 18;
  const cells = specs.map((spec, i) => {
    const left = (i % 3) * cellWidth + pad;
    const top = Math.floor(i / 3) * cellHeight + pad + labelHeight;
    const plotWidth = cellWidth - 2 * pad;
    const plotHeight = cellHeight - 2 * pad - labelHeight;
    const label = `<text x="${left}" y="${top - 8}" font-family="system-ui, sans-serif" font-size="13" fill="#808080">${spec.label}</text>`;
    return `${label}
  ${grid(spec.period, left, top, plotWidth, plotHeight)}
  ${polyline(spec.fn, left, top, plotWidth, plotHeight, 384, 2)}`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  ${cells.join("\n  ")}
</svg>
`;
};

mkdirSync(mediaDir, { recursive: true });
for (const spec of specs) {
  writeFileSync(join(mediaDir, `${spec.name}.svg`), renderPlot(spec));
}
writeFileSync(join(mediaDir, "hero.svg"), renderHero());
console.log(`Wrote ${specs.length + 1} SVGs to ${mediaDir}`);
