/**
 * Deterministic data for the hero scatter plot: points that start as noise
 * and settle into four clusters, plus one outlier that belongs to none.
 * Shared by the build (final positions in the static SVG) and the browser
 * (start positions for the one-time animation), so both always agree.
 */

export const WIDTH = 400;
export const HEIGHT = 320;
export const PAD = 18;

export interface ScatterPoint {
  /** Start (noise) position */
  x0: number;
  y0: number;
  /** Final (clustered) position */
  x: number;
  y: number;
  /** Cluster index 0-3, or -1 for the outlier */
  cluster: number;
}

/** Small seeded PRNG (mulberry32), so every build and visit look the same. */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const CLUSTERS = [
  { cx: 110, cy: 96, sx: 30, sy: 22, n: 52 },
  { cx: 250, cy: 92, sx: 22, sy: 24, n: 46 },
  { cx: 150, cy: 228, sx: 34, sy: 20, n: 56 },
  { cx: 286, cy: 214, sx: 22, sy: 28, n: 45 },
];

/** Placed clearly outside every cluster. */
const OUTLIER = { x: 368, y: 34 };

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export function scatterPoints(seed = 20260527): ScatterPoint[] {
  const rand = mulberry32(seed);
  const gauss = () => {
    // Box-Muller
    const u = Math.max(rand(), 1e-9);
    const v = rand();
    // Tails trimmed to ±2σ so no cluster point drifts toward the outlier
    return clamp(Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v), -2, 2);
  };
  const noise = () => ({
    x0: PAD + rand() * (WIDTH - 2 * PAD),
    y0: PAD + rand() * (HEIGHT - 2 * PAD),
  });

  const points: ScatterPoint[] = [];
  CLUSTERS.forEach((c, i) => {
    for (let k = 0; k < c.n; k++) {
      points.push({
        ...noise(),
        x: clamp(c.cx + gauss() * c.sx, PAD, WIDTH - PAD),
        y: clamp(c.cy + gauss() * c.sy, PAD, HEIGHT - PAD),
        cluster: i,
      });
    }
  });
  points.push({ ...noise(), ...OUTLIER, cluster: -1 });
  return points; // 199 clustered + 1 outlier = 200
}

/** Rounded to keep the static SVG small. */
export const r1 = (v: number) => Math.round(v * 10) / 10;
