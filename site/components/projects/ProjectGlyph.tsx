import type { Specialty } from "@/lib/taxonomy";

/** Deterministic pseudo-random sequence from a string seed. */
function rng(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

/**
 * A small generative figure that identifies a project at a glance.
 * The form follows the primary specialty: bars (BI), steps (analytics),
 * scatter + boundary (ML), pipeline nodes (ML eng), token lattice (AI), control chart (MLOps).
 */
export function ProjectGlyph({ seed, kind, className }: { seed: string; kind: Specialty; className?: string }) {
  const r = rng(seed);
  const W = 240, H = 120;
  let body: React.ReactNode;

  switch (kind) {
    case "bi": {
      const n = 14;
      body = Array.from({ length: n }, (_, i) => {
        const h = 18 + r() * 80;
        return <rect key={i} x={10 + i * 16} y={H - 10 - h} width="9" height={h} rx="1.5" className={i === n - 4 ? "fill-accent" : "fill-current opacity-25"} />;
      });
      break;
    }
    case "analytics": {
      const pts: string[] = [];
      for (let i = 0, y = 22; i < 12; i++) {
        y += r() * 9;
        pts.push(`${12 + i * 19.5},${y}`);
      }
      body = (
        <>
          <polyline points={pts.join(" ")} fill="none" stroke="currentColor" strokeOpacity=".3" strokeWidth="1.5" />
          <polyline points={pts.map((p) => { const [x, yy] = p.split(","); return `${x},${+yy * 0.55 + 10}`; }).join(" ")} fill="none" className="stroke-accent" strokeWidth="1.8" />
        </>
      );
      break;
    }
    case "ml": {
      body = (
        <>
          {Array.from({ length: 46 }, (_, i) => {
            const x = 12 + r() * 216, y = 10 + r() * 100;
            const pos = y < 110 - x * 0.42;
            return <circle key={i} cx={x} cy={y} r="2.6" className={pos ? "fill-accent" : "fill-current opacity-30"} />;
          })}
          <line x1="0" y1="110" x2="240" y2="9" stroke="currentColor" strokeOpacity=".5" strokeDasharray="3 4" />
        </>
      );
      break;
    }
    case "ml-eng": {
      const xs = [22, 82, 142, 202];
      body = (
        <>
          <line x1="22" y1="60" x2="202" y2="60" stroke="currentColor" strokeOpacity=".3" />
          {xs.map((x, i) => (
            <g key={x}>
              <rect x={x - 14} y={46} width="28" height="28" rx="6" className={i === 2 ? "fill-accent" : "fill-none"} stroke="currentColor" strokeOpacity={i === 2 ? 0 : 0.45} />
              <line x1={x} y1={20 + r() * 8} x2={x} y2="46" stroke="currentColor" strokeOpacity=".2" strokeDasharray="2 3" />
            </g>
          ))}
        </>
      );
      break;
    }
    case "ai": {
      body = Array.from({ length: 7 }, (_, row) =>
        Array.from({ length: 13 }, (_, col) => {
          const v = r();
          return <rect key={`${row}-${col}`} x={12 + col * 17.5} y={8 + row * 15} width="11" height="9" rx="2" className={v > 0.86 ? "fill-accent" : "fill-current"} opacity={v > 0.86 ? 1 : 0.08 + v * 0.25} />;
        }),
      );
      break;
    }
    case "mlops": {
      const pts: (readonly [number, number])[] = [];
      for (let i = 0, y = 60; i < 30; i++) {
        y = Math.max(28, Math.min(96, y + (r() - 0.5) * 18 + (i > 22 ? -4 : 0)));
        pts.push([8 + i * 7.7, y]);
      }
      body = (
        <>
          <rect x="0" y="34" width="240" height="52" className="fill-current" opacity=".05" />
          <line x1="0" y1="34" x2="240" y2="34" stroke="currentColor" strokeOpacity=".35" strokeDasharray="4 4" />
          <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke="currentColor" strokeOpacity=".55" strokeWidth="1.5" />
          {pts.filter(([, yy]) => yy < 34).map(([x, yy]) => <circle key={x} cx={x} cy={yy} r="3" className="fill-accent" />)}
        </>
      );
      break;
    }
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} aria-hidden preserveAspectRatio="xMidYMid meet">
      {body}
    </svg>
  );
}
