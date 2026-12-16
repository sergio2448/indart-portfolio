import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Work } from "@/lib/works";

// Static export under a subpath: plain <img> does not get basePath added for us.
const base = process.env.PAGES_BASE_PATH || "";

/**
 * Server component, evaluated at build time. Shows the photograph when
 * public/works/<slug>.jpg exists in the build, and a neutral "pending" block
 * with the same proportions when it does not. The images are not in the
 * repository yet (see .gitignore), so the deployed site shows the block.
 */
export function WorkImage({ work, thumb = false, eager = false, className }: { work: Work; thumb?: boolean; eager?: boolean; className?: string }) {
  const file = `works/${thumb ? "thumb/" : ""}${work.slug}.jpg`;
  const { width: w, height: h } = work;

  if (!existsSync(join(process.cwd(), "public", file))) {
    return (
      <svg className={className} viewBox={`0 0 ${w} ${h}`} width={w} height={h} role="img" aria-label={`Imagen pendiente: ${work.title}`}>
        <rect width={w} height={h} fill="#e4e3df" />
        <text x={w / 2} y={h / 2} textAnchor="middle" dominantBaseline="middle" fontSize={h / 32} letterSpacing={h / 220} fill="rgba(0,0,0,0.4)">
          IMAGEN PENDIENTE
        </text>
      </svg>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={`${base}/${file}`}
      width={w}
      height={h}
      alt={`${work.title}, ${work.year}. ${work.medium}.`}
      loading={eager ? "eager" : "lazy"}
    />
  );
}
