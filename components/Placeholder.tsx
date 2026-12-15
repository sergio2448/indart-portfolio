import type { Work } from "@/lib/works";

/** Grey block standing in for a photograph of the work. Swap for next/image later. */
export function Placeholder({ work, cover = false, className }: { work: Work; cover?: boolean; className?: string }) {
  const { width: w, height: h } = work;
  return (
    <svg
      className={className}
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      preserveAspectRatio={cover ? "xMidYMid slice" : "xMidYMid meet"}
      role="img"
      aria-label={`Placeholder image for ${work.title}`}
    >
      <rect width={w} height={h} fill={work.tone} />
      <text
        x={w / 2}
        y={h / 2}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={Math.min(w, h) / 28}
        letterSpacing={Math.min(w, h) / 200}
        fill="rgba(0,0,0,0.35)"
      >
        PLACEHOLDER IMAGE
      </text>
    </svg>
  );
}
