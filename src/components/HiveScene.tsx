import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { products, type ProductSlug } from "@/lib/site";
import { EMBER, Shapes, art, ngon, project, type P2, type Prism } from "./Wireframe";

/**
 * The studio's hive: one cell per product on three terraces, and one empty cell for the visitor's project.
 * Rows go down towards the viewer, so the front wall of every cell stays visible and carries its name.
 */
const SPACING = 90;
const RADIUS = 86;
const STEP = 36;

// [cell, axial q, axial r], back to front.
const cells: [ProductSlug | "yours", number, number][] = [
  ["salle-de-sport", 0, -1],
  ["paieo", -1, 0],
  ["caissa", 1, -1],
  ["quincaillerie", 0, 0],
  ["paietn", -1, 1],
  ["cabinet-medical", 1, 0],
  ["yours", 0, 1],
];

const centre = (shapes: Prism[]): P2 => {
  const xs = shapes.flatMap((s) => s.base.map((p) => p[0]));
  const ys = shapes.flatMap((s) => s.base.map((p) => p[1]));
  return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
};

const ART_SCALE = 0.72;
/** Drawings sit slightly forward on their cell, clear of the name behind them. */
const FORWARD = 7;

export function HiveScene({ className = "" }: { className?: string }) {
  const t = useTranslations("hive");
  return (
    <svg
      viewBox="-292 -312 584 510"
      className={`hive ${className}`}
      role="group"
      aria-label={t("label")}
      direction="ltr"
      strokeLinejoin="round"
    >
      {cells.map(([id, q, r], i) => {
        const yours = id === "yours";
        const [cx, cy] = [SPACING * Math.sqrt(3) * (q + r / 2), SPACING * 1.5 * r];
        const height = (2 - r) * STEP;
        const body = ngon(6, cx, cy, RADIUS, 0, height, yours ? "#fff0f4" : "#f3f7ff");
        const [px, py] = project(cx, cy, height);
        // Middle of the front wall, just under the top edge; the wall slopes by 0.155.
        const label = `matrix(1 0.155 0 1 ${(px - 0.2745 * RADIUS).toFixed(1)} ${(py + 0.5915 * RADIUS + 20).toFixed(1)})`;
        const drawing = yours ? null : art[id];
        const mid = drawing ? centre(drawing.shapes) : null;
        const [ax, ay] = mid ? project(mid[0], mid[1], 0) : [0, 0];
        return (
          <Link
            key={id}
            href={yours ? "/contact" : `/products/${id}`}
            aria-label={yours ? t("yours") : products[id].name}
            className="hive-cell"
          >
            <g className="hive-rise" style={{ animationDelay: `${i * 70}ms` }}>
              <g className="hive-lift">
                <g fill="#ffffff" stroke={yours ? EMBER : "#a9bfec"} strokeDasharray={yours ? "5 4" : undefined}>
                  <Shapes shapes={[body]} />
                </g>
                {drawing ? (
                  <g
                    transform={`translate(${(px - ax * ART_SCALE).toFixed(1)} ${(py + FORWARD - ay * ART_SCALE).toFixed(1)}) scale(${ART_SCALE})`}
                    fill="#ffffff"
                    stroke={drawing.stroke}
                    strokeWidth={1.25 / ART_SCALE}
                  >
                    <Shapes shapes={drawing.shapes} />
                  </g>
                ) : (
                  // The place waiting for a project
                  <path d={`M${px - 17} ${py}h34M${px} ${py - 17}v34`} stroke={EMBER} strokeWidth="3" strokeLinecap="round" fill="none" />
                )}
                <text transform={label} textAnchor="middle" className={`hive-label ${yours ? "fill-ember" : "fill-fg"}`}>
                  {yours ? t("yours") : products[id].name}
                </text>
              </g>
            </g>
          </Link>
        );
      })}
    </svg>
  );
}
