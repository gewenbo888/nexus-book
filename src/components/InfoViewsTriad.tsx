"use client";

import { T, useLang } from "./lang";
import { INFO_VIEWS, InfoView } from "./content";

/* ── Triangle geometry helpers ──────────────────────────────────────────────
   SVG canvas: 720 × 280
   Corners (named positions, not political alignment):
     NAIVE     → top-centre  (360, 30)
     POPULIST  → bottom-left (60, 254)
     HARARI    → bottom-right (660, 254)
   Each view is plotted inside the triangle by blending barycentric weights
   derived from its truthRole + powerRole values.
   truthRole  high → toward NAIVE (top)
   powerRole  high → toward POPULIST (bottom-left) for simplicity; we invert
     the axis so powerRole high AND truthRole mid → bottom-right (HARARI).
   For the three fixed views we just pre-compute nice dot positions.
───────────────────────────────────────────────────────────────────────────── */

const W = 720;
const H = 280;

// Triangle vertices
const VN = { x: 360, y: 30 };   // NAIVE
const VP = { x: 60,  y: 254 };  // POPULIST
const VH = { x: 660, y: 254 };  // HARARI

// Dot positions: blend barycentrically using truthRole & powerRole
function dotPos(truthRole: number, powerRole: number) {
  const t = truthRole / 100;        // weight toward NAIVE
  const p = powerRole / 100;        // weight toward POPULIST
  const h = Math.max(0, 1 - t - p); // residual toward HARARI

  // Normalize so weights sum to 1 (clamp negatives to 0)
  const tp = Math.max(0, t);
  const pp = Math.max(0, p);
  const hp = Math.max(0, h);
  const sum = tp + pp + hp || 1;

  return {
    x: (tp * VN.x + pp * VP.x + hp * VH.x) / sum,
    y: (tp * VN.y + pp * VP.y + hp * VH.y) / sum,
  };
}

const TRI_PATH = `M ${VN.x} ${VN.y} L ${VP.x} ${VP.y} L ${VH.x} ${VH.y} Z`;

/* Mini bar (0-100%) */
function MiniBar({
  label,
  pct,
  accent,
}: {
  label: string;
  pct: number;
  accent: string;
}) {
  return (
    <div className="space-y-0.5">
      <div className="label-mono text-[0.55rem] opacity-60">{label}</div>
      <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, background: accent }}
        />
      </div>
    </div>
  );
}

/* Single detail card */
function ViewCard({ view, isHarari }: { view: InfoView; isHarari: boolean }) {
  const { lang } = useLang();

  return (
    <div
      className="holo rounded-xl p-5 flex flex-col gap-3 relative"
      style={{
        borderColor: `${view.accent}40`,
        ...(isHarari
          ? {
              borderColor: `${view.accent}80`,
              boxShadow: `0 0 32px -8px ${view.accent}55, 0 0 2px ${view.accent}40`,
            }
          : {}),
      }}
    >
      {isHarari && (
        <div
          className="absolute inset-0 rounded-xl pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 60% 50% at 50% 0%, ${view.accent}12, transparent 70%)`,
          }}
        />
      )}

      {/* Name */}
      <div
        className="display text-xl md:text-2xl leading-tight"
        style={{ color: view.accent }}
      >
        <T v={view.name} />
      </div>

      {/* Thesis */}
      <div className="space-y-0.5">
        <div className="label-mono text-[0.55rem] opacity-50">
          {lang === "zh" ? "论题" : "THESIS"}
        </div>
        <p className="text-sm text-ghost-100 leading-snug">
          <T v={view.thesis} />
        </p>
      </div>

      {/* Symptom */}
      <div className="space-y-0.5">
        <div className="label-mono text-[0.55rem] opacity-50">
          {lang === "zh" ? "症状" : "SYMPTOM"}
        </div>
        <p className="text-sm italic text-ghost-300 leading-snug">
          <T v={view.symptom} />
        </p>
      </div>

      {/* Remedy */}
      <div className="space-y-0.5">
        <div className="label-mono text-[0.55rem] opacity-50">
          {lang === "zh" ? "对策" : "REMEDY"}
        </div>
        <p className="text-sm italic text-ghost-200 leading-snug">
          <T v={view.remedy} />
        </p>
      </div>

      {/* Bars */}
      <div className="mt-auto pt-2 grid grid-cols-2 gap-3">
        <MiniBar
          label={lang === "zh" ? "真相权重" : "TRUTH"}
          pct={view.truthRole}
          accent={view.accent}
        />
        <MiniBar
          label={lang === "zh" ? "权力权重" : "POWER"}
          pct={view.powerRole}
          accent={view.accent}
        />
      </div>
    </div>
  );
}

/* Triangle SVG diagram */
function TriangleDiagram() {
  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full max-w-2xl mx-auto"
        style={{ minWidth: 320 }}
        aria-hidden
      >
        <defs>
          {/* Edge gradients */}
          <linearGradient id="tri-edge-np" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5ddcff" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#ff6b8a" stopOpacity="0.7" />
          </linearGradient>
          <linearGradient id="tri-edge-nh" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#5ddcff" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#e8c466" stopOpacity="0.7" />
          </linearGradient>
          <linearGradient id="tri-edge-ph" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff6b8a" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#e8c466" stopOpacity="0.7" />
          </linearGradient>
          {/* Glow filters */}
          <filter id="glow-naive" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="glow-pop" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="glow-har" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Faint fill */}
        <path d={TRI_PATH} fill="rgba(232,196,102,0.03)" />

        {/* Edges with pulse animation */}
        <line
          x1={VN.x} y1={VN.y} x2={VP.x} y2={VP.y}
          stroke="url(#tri-edge-np)" strokeWidth={1.5}
          strokeDasharray="6 10"
          className="flow"
          opacity={0.7}
        />
        <line
          x1={VN.x} y1={VN.y} x2={VH.x} y2={VH.y}
          stroke="url(#tri-edge-nh)" strokeWidth={1.5}
          strokeDasharray="6 10"
          className="flow"
          style={{ animationDelay: "0.5s" }}
          opacity={0.7}
        />
        <line
          x1={VP.x} y1={VP.y} x2={VH.x} y2={VH.y}
          stroke="url(#tri-edge-ph)" strokeWidth={1.5}
          strokeDasharray="6 10"
          className="flow"
          style={{ animationDelay: "1s" }}
          opacity={0.7}
        />

        {/* Corner vertex circles */}
        <circle cx={VN.x} cy={VN.y} r={6}  fill="#5ddcff" filter="url(#glow-naive)" opacity={0.9} />
        <circle cx={VP.x} cy={VP.y} r={6}  fill="#ff6b8a" filter="url(#glow-pop)"   opacity={0.9} />
        <circle cx={VH.x} cy={VH.y} r={7}  fill="#e8c466" filter="url(#glow-har)"   opacity={1}   />

        {/* Corner labels */}
        <text
          x={VN.x} y={VN.y - 14}
          textAnchor="middle"
          fontSize="9.5"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="3"
          fill="#5ddcff"
          opacity={0.85}
        >NAIVE</text>

        <text
          x={VP.x} y={VP.y + 18}
          textAnchor="middle"
          fontSize="9.5"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="3"
          fill="#ff6b8a"
          opacity={0.85}
        >POPULIST</text>

        <text
          x={VH.x} y={VH.y + 18}
          textAnchor="middle"
          fontSize="9.5"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="3"
          fill="#e8c466"
          opacity={0.95}
        >HARARI</text>

        {/* Axis labels inside triangle */}
        <text
          x={(VN.x + VP.x) / 2 - 22} y={(VN.y + VP.y) / 2}
          textAnchor="end"
          fontSize="8"
          fontFamily="JetBrains Mono, monospace"
          fill="rgba(255,255,255,0.28)"
          transform={`rotate(-55, ${(VN.x + VP.x) / 2 - 22}, ${(VN.y + VP.y) / 2})`}
        >TRUTH MATTERS →</text>

        <text
          x={(VN.x + VH.x) / 2 + 22} y={(VN.y + VH.y) / 2}
          textAnchor="start"
          fontSize="8"
          fontFamily="JetBrains Mono, monospace"
          fill="rgba(255,255,255,0.28)"
          transform={`rotate(55, ${(VN.x + VH.x) / 2 + 22}, ${(VN.y + VH.y) / 2})`}
        >POWER MATTERS →</text>

        {/* Dot for each view */}
        {INFO_VIEWS.map((v) => {
          const pos = dotPos(v.truthRole, v.powerRole);
          const r = v.key === "harari" ? 9 : 7;
          return (
            <g key={v.key}>
              {/* Glow ring */}
              <circle
                cx={pos.x} cy={pos.y}
                r={r + 5}
                fill="none"
                stroke={v.accent}
                strokeWidth={0.8}
                opacity={v.key === "harari" ? 0.5 : 0.3}
                className="pulse-anim"
              />
              {/* Filled dot */}
              <circle
                cx={pos.x} cy={pos.y}
                r={r}
                fill={v.accent}
                opacity={0.92}
              />
              {/* Dot label */}
              <text
                x={pos.x}
                y={pos.y - r - 6}
                textAnchor="middle"
                fontSize="8"
                fontFamily="Cormorant Garamond, serif"
                fontStyle="italic"
                fill={v.accent}
                opacity={0.85}
              >
                {v.key === "naive" ? "naive" : v.key === "populist" ? "populist" : "harari"}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ── Main component ────────────────────────────────────────────────────────── */
export default function InfoViewsTriad() {
  return (
    <section className="holo rounded-2xl p-6 md:p-10 space-y-8">
      {/* Heading */}
      <div className="space-y-2">
        <div className="label-mono text-[0.6rem] opacity-60">
          PROLOGUE · INFORMATION
        </div>
        <h2 className="display text-3xl md:text-4xl vital-text leading-tight">
          <T v={{ en: "Three Views of What Information Is", zh: "关于「信息是什么」的三种看法" }} />
        </h2>
        <p className="text-sm text-ghost-300 max-w-2xl leading-relaxed">
          <T
            v={{
              en: "Harari opens the book by rejecting the first, the second, and offering a third.",
              zh: "赫拉利在开篇否定了第一种、第二种，并提出第三种。",
            }}
          />
        </p>
      </div>

      {/* Triangle diagram */}
      <TriangleDiagram />

      {/* 3-column detail cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {INFO_VIEWS.map((view) => (
          <ViewCard
            key={view.key}
            view={view}
            isHarari={view.key === "harari"}
          />
        ))}
      </div>

      {/* Closing aside */}
      <p className="display text-base md:text-lg italic text-center"
         style={{ color: "#f3d77c", textShadow: "0 0 22px rgba(232,196,102,0.35)" }}>
        <T
          v={{
            en: "“A network’s wisdom is measured less by what it knows than by how it changes its mind.”",
            zh: "“网络的智慧，更在于它如何改变心意，而不在于它知道什么。”",
          }}
        />
      </p>
    </section>
  );
}
