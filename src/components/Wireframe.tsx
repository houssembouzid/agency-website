import type { ProductSlug, ServiceSlug } from "@/lib/site";

/** Isometric line drawings: one per product and service, plus a few for general pages.
    Ember red is reserved for the visitor's own project. */

export type P2 = [number, number];
/** `ghost` draws a dashed, unfilled shape: something not built yet. */
export type Prism = { base: P2[]; z: number; h: number; round?: boolean; fill?: string; ghost?: boolean };

export const project = (x: number, y: number, z: number): P2 => [(x - y) * 0.866, (x + y) * 0.5 - z];
const toPath = (pts: P2[]) => pts.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" ");

const box = (x: number, y: number, z: number, w: number, d: number, h: number, fill?: string): Prism => ({
  base: [
    [x, y],
    [x + w, y],
    [x + w, y + d],
    [x, y + d],
  ],
  z,
  h,
  fill,
});
export const ngon = (n: number, cx: number, cy: number, r: number, z: number, h: number, fill?: string): Prism => ({
  base: Array.from({ length: n }, (_, i) => {
    const a = ((i + 0.5) / n) * 2 * Math.PI;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  }),
  z,
  h,
  round: n > 8,
  fill,
});
const disc = (cx: number, cy: number, r: number, z: number, h: number, fill?: string) => ngon(28, cx, cy, r, z, h, fill);
/** Honeycomb cell in axial coordinates (24 = spacing radius, 22 = drawn radius). */
const cell = (q: number, r: number, h: number, fill?: string, z = 0) => ngon(6, 24 * Math.sqrt(3) * (q + r / 2), 36 * r, 22, z, h, fill);

const BLUE = "#1557f0";
export const EMBER = "#e4004c";

// Shapes are listed back to front.
type General = "hive" | "project" | "pages" | "scope" | "wire" | "solid" | "live";

export const art: Record<ProductSlug | ServiceSlug | General, { stroke: string; shapes: Prism[] }> = {
  caissa: {
    stroke: "#1557f0",
    shapes: [
      box(0, 0, 0, 84, 66, 20),
      box(8, 8, 20, 30, 50, 8),
      box(14, 10, 28, 6, 46, 46, "#e8efff"),
      box(52, 12, 20, 22, 16, 5),
      box(52, 36, 20, 22, 16, 5),
      box(56, 41, 25, 14, 3, 30),
    ],
  },
  quincaillerie: {
    stroke: "#d9772b",
    shapes: [
      box(0, 0, 0, 40, 40, 32),
      box(44, 0, 0, 40, 40, 32),
      box(0, 44, 0, 40, 40, 32),
      box(44, 44, 0, 40, 40, 32),
      box(22, 22, 32, 40, 40, 32, "#fdf0e4"),
    ],
  },
  "cabinet-medical": {
    stroke: "#12909f",
    shapes: [
      box(0, 0, 0, 90, 90, 14),
      {
        base: [
          [34, 14],
          [56, 14],
          [56, 34],
          [76, 34],
          [76, 56],
          [56, 56],
          [56, 76],
          [34, 76],
          [34, 56],
          [14, 56],
          [14, 34],
          [34, 34],
        ],
        z: 14,
        h: 24,
        fill: "#e2f5f6",
      },
    ],
  },
  "salle-de-sport": {
    stroke: "#7a5cf0",
    shapes: [disc(45, 45, 46, 0, 14), disc(45, 45, 36, 14, 14, "#efebff"), disc(45, 45, 25, 28, 12), disc(45, 45, 7, 40, 34)],
  },
  paietn: {
    stroke: "#2f8f4e",
    shapes: [0, 1, 2, 3].map((i) => box(0, 0, i * 17, 66, 90, 6, i === 3 ? "#e6f5ea" : undefined)),
  },
  paieo: {
    stroke: "#1557f0",
    shapes: [
      ...[0, 1, 2, 3].map((i) => disc(20, 20, 21, i * 11, 11, i === 3 ? "#e8efff" : undefined)),
      ...[0, 1, 2].map((i) => disc(70, 20, 21, i * 11, 11)),
      ...[0, 1].map((i) => disc(45, 66, 21, i * 11, 11)),
    ],
  },
  hive: {
    stroke: "#1557f0",
    shapes: [
      cell(0, -1, 30),
      cell(-1, 0, 46),
      cell(1, -1, 20),
      cell(0, 0, 58, "#8fb4ff"),
      cell(-1, 1, 22),
      cell(1, 0, 34, "#e8efff"),
      cell(0, 1, 14),
    ],
  },
  // The hive with one place left open for the visitor's project.
  project: {
    stroke: BLUE,
    shapes: [
      cell(0, -1, 46),
      cell(-1, 0, 38),
      cell(1, -1, 30, "#e8efff"),
      cell(0, 0, 24),
      cell(-1, 1, 16, "#e8efff"),
      cell(1, 0, 14),
      { ...cell(0, 1, 40), ghost: true },
    ],
  },
  pages: {
    stroke: BLUE,
    shapes: [box(0, 0, 0, 70, 90, 10), box(6, -4, 14, 70, 90, 10, "#e8efff"), box(-2, 3, 28, 70, 90, 10)],
  },
  "web-development": {
    stroke: BLUE,
    shapes: [box(0, 0, 0, 96, 70, 6), box(8, 10, 6, 80, 4, 56), box(16, 34, 6, 52, 4, 34, "#8fb4ff"), box(60, 52, 6, 22, 4, 30, "#e8efff")],
  },
  "product-development": {
    stroke: BLUE,
    shapes: [cell(-1, 0, 62, "#8fb4ff"), cell(0, 0, 40, "#e8efff"), cell(1, 0, 18)],
  },
  "product-launch": {
    stroke: BLUE,
    shapes: [
      disc(45, 45, 46, 0, 8),
      disc(45, 45, 34, 8, 8, "#e8efff"),
      disc(45, 45, 15, 16, 46),
      disc(45, 45, 11, 62, 10),
      disc(45, 45, 6, 72, 12, "#8fb4ff"),
    ],
  },
  consulting: {
    stroke: BLUE,
    shapes: [
      disc(45, 45, 48, 0, 16),
      disc(45, 45, 39, 16, 3, "#e8efff"),
      {
        base: [
          [45, 12],
          [53, 45],
          [45, 78],
          [37, 45],
        ],
        z: 19,
        h: 8,
        fill: "#8fb4ff",
      },
      disc(45, 45, 4, 27, 6),
    ],
  },
  freelance: {
    stroke: BLUE,
    shapes: [
      cell(0, -1, 26),
      cell(-1, 0, 26),
      cell(1, -1, 26),
      cell(-1, 1, 26),
      cell(1, 0, 26),
      cell(0, 1, 26),
      cell(0, 0, 26, "#8fb4ff", 40),
    ],
  },
  // The four steps of a project: outline, wireframe, solid, in the hive.
  scope: { stroke: EMBER, shapes: [{ ...cell(0, 0, 0), ghost: true }] },
  wire: { stroke: EMBER, shapes: [{ ...cell(0, 0, 34), ghost: true }] },
  solid: { stroke: EMBER, shapes: [cell(0, 0, 34, "#ffe3ec")] },
  live: {
    stroke: BLUE,
    shapes: [cell(0, -1, 34), cell(-1, 0, 34), cell(1, -1, 34), cell(0, 0, 50, "#e4004c"), cell(-1, 1, 24), cell(1, 0, 24), cell(0, 1, 14)],
  },
};

const depth = (p: P2) => p[0] + p[1];

export type Drawing = keyof typeof art;

/** Shapes of one drawing, to place inside an <svg>. */
export function Shapes({ shapes, ghost = EMBER }: { shapes: Prism[]; ghost?: string }) {
  return shapes.map((s, i) => {
    const top = s.base.map(([x, y]) => project(x, y, s.z + s.h));
    if (s.ghost) {
      return (
        <g key={i} fill="none" stroke={ghost} strokeDasharray="3 2.5">
          {s.h > 0 && <polygon points={toPath(s.base.map(([x, y]) => project(x, y, s.z)))} />}
          {s.h > 0 &&
            s.base.map((p, k) => {
              const [[x1, y1], [x2, y2]] = [project(...p, s.z), project(...p, s.z + s.h)];
              return <line key={k} x1={x1.toFixed(1)} y1={y1.toFixed(1)} x2={x2.toFixed(1)} y2={y2.toFixed(1)} />;
            })}
          <polygon points={toPath(top)} />
        </g>
      );
    }
    // Only sides turned towards the viewer are drawn, back to front.
    const facing = (a: P2, b: P2) => b[1] - a[1] - (b[0] - a[0]) > 0.001;
    const at = (k: number) => s.base[(k + s.base.length) % s.base.length];
    const sides = s.base
      .map((a, k) => [a, at(k + 1)] as const)
      .filter(([a, b]) => facing(a, b))
      .sort((m, n) => depth(m[0]) + depth(m[1]) - depth(n[0]) - depth(n[1]));
    if (s.round) {
      // Curved side: one outline instead of a line per facet.
      const start = s.base.findIndex((_, k) => facing(at(k), at(k + 1)) && !facing(at(k - 1), at(k)));
      const arc = Array.from({ length: sides.length + 1 }, (_, k) => at(start + k));
      return (
        <g key={i}>
          <polygon
            points={toPath([...arc.map(([x, y]) => project(x, y, s.z)), ...arc.toReversed().map(([x, y]) => project(x, y, s.z + s.h))])}
          />
          <polygon points={toPath(top)} fill={s.fill} />
        </g>
      );
    }
    return (
      <g key={i}>
        {sides.map(([a, b], k) => (
          <polygon key={k} points={toPath([project(...a, s.z), project(...b, s.z), project(...b, s.z + s.h), project(...a, s.z + s.h)])} />
        ))}
        <polygon points={toPath(top)} fill={s.fill} />
      </g>
    );
  });
}

/** Colours on dark bands: [face, line, tinted face, dashed line]. */
const tones = {
  navy: ["#06245a", "#8fb4ff", "#123a86", "#ff6f98"],
  blue: ["#1557f0", "#ffffff", "#ffffff", "#ffffff"],
};

export function Wireframe({ name, tone, className = "" }: { name: Drawing; tone?: keyof typeof tones; className?: string }) {
  const { stroke, shapes } = art[name];
  const [face, line, tint, ghost] = tone ? tones[tone] : ["#ffffff", stroke, "", EMBER];
  const all = shapes.flatMap((s) => s.base.flatMap(([x, y]) => [project(x, y, s.z), project(x, y, s.z + s.h)]));
  const xs = all.map((p) => p[0]);
  const ys = all.map((p) => p[1]);
  const [x0, y0] = [Math.min(...xs) - 2, Math.min(...ys) - 2];
  const viewBox = [x0, y0, Math.max(...xs) - x0 + 2, Math.max(...ys) - y0 + 2].map((n) => n.toFixed(1)).join(" ");
  return (
    <svg viewBox={viewBox} className={className} fill={face} stroke={line} strokeWidth="1" strokeLinejoin="round" aria-hidden="true">
      <Shapes ghost={ghost} shapes={tone ? shapes.map((s) => ({ ...s, fill: s.fill && tint })) : shapes} />
    </svg>
  );
}
