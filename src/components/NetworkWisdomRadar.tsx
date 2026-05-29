"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { T, useLang } from "./lang";
import { CAPACITIES, PROFILES } from "./content";

/* ── Types ─────────────────────────────────────────────────────────────────── */
type ProfileKey = "oral" | "scriptural" | "print" | "algorithmic";

/* ── Palette ────────────────────────────────────────────────────────────────── */
const PROFILE_COLOR: Record<ProfileKey, string> = {
  oral:        "#9986ff", // neuro-violet
  scriptural:  "#e8c466", // vital-amber
  print:       "#34dba8", // bio-jade
  algorithmic: "#d83a55", // pulse-crimson
};

/* ── Octagon geometry (viewBox 360×360, centre 180,180, radius 130) ─────────── */
const CX = 180;
const CY = 180;
const R  = 130;
const N  = 8;

function octagonPoint(i: number, r: number): [number, number] {
  // Start at top (−π/2), go clockwise
  const angle = (Math.PI * 2 * i) / N - Math.PI / 2;
  return [CX + r * Math.cos(angle), CY + r * Math.sin(angle)];
}

function octagonPath(values: number[]): string {
  // values: 0..100 for each of the 8 axes
  const pts = values.map((v, i) => octagonPoint(i, (v / 100) * R));
  return pts.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`).join(" ") + " Z";
}

/* ── Extract values for a profile key ──────────────────────────────────────── */
function profileValues(key: ProfileKey): number[] {
  return CAPACITIES.map((c) => c[key]);
}

/* ── Lerp helper ────────────────────────────────────────────────────────────── */
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/* ── Ghost profiles to show at low opacity ──────────────────────────────────── */
const ALL_PROFILES: ProfileKey[] = ["oral", "scriptural", "print", "algorithmic"];

/* ── Spoke label offset to avoid clipping ──────────────────────────────────── */
const LABEL_R = R + 22;

/* ── Axis label positions (8 vertices) ─────────────────────────────────────── */
function labelAnchor(i: number): "start" | "middle" | "end" {
  const [x] = octagonPoint(i, 1);
  if (x > CX + 4)  return "start";
  if (x < CX - 4)  return "end";
  return "middle";
}
function labelDy(i: number): number {
  const [, y] = octagonPoint(i, 1);
  if (y > CY + 4) return 14;
  if (y < CY - 4) return -6;
  return 4;
}

/* ── Formula bar ────────────────────────────────────────────────────────────── */
function FormulaBar({ lang }: { lang: "en" | "zh" }) {
  const syms = CAPACITIES.map((c) => c.sym);
  const names = CAPACITIES.map((c) => c.name[lang]);
  const inner = syms
    .map((s, i) => (
      <span key={s}>
        <span style={{ color: "#f3d77c", fontWeight: 600 }}>{s}</span>
        <span className="opacity-55 text-[0.7rem]">·</span>
        <span className="opacity-70">{names[i]}</span>
        {i < syms.length - 1 && <span className="opacity-35 mx-1">+</span>}
      </span>
    ));

  return (
    <div
      className="rounded-xl px-4 py-3 text-[0.68rem] font-mono leading-loose flex flex-wrap gap-x-1 gap-y-0.5 items-baseline"
      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(232,196,102,0.15)" }}
    >
      <span style={{ color: "#f3d77c" }}>
        {lang === "zh" ? "网络智慧 =" : "Network Wisdom ="}
      </span>{" "}
      {inner}
    </div>
  );
}

/* ── Profile pill button ─────────────────────────────────────────────────────── */
function ProfilePill({
  pKey, active, onClick,
}: {
  pKey: ProfileKey; active: boolean; onClick: () => void;
}) {
  const profile = PROFILES.find((p) => p.key === pKey)!;
  const color   = PROFILE_COLOR[pKey];
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className="rounded-full px-4 py-1.5 text-xs font-mono transition-all duration-300"
      style={{
        border: `1.5px solid ${active ? color : "rgba(255,255,255,0.12)"}`,
        background: active ? `${color}18` : "transparent",
        color: active ? color : "rgba(255,255,255,0.45)",
        boxShadow: active ? `0 0 14px -4px ${color}70` : "none",
      }}
    >
      <T v={profile.name} />
    </button>
  );
}

/* ── Animated radar SVG ─────────────────────────────────────────────────────── */
function RadarSVG({
  activeKey,
  hoveredAxis,
  onVertexHover,
}: {
  activeKey: ProfileKey;
  hoveredAxis: number | null;
  onVertexHover: (i: number | null) => void;
}) {
  // Interpolated values for the active profile polygon
  const targetRef  = useRef<number[]>(profileValues(activeKey));
  const currentRef = useRef<number[]>(profileValues(activeKey));
  const [displayVals, setDisplayVals] = useState<number[]>(profileValues(activeKey));
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const DURATION = 600;

  const animate = useCallback(
    (timestamp: number) => {
      if (startRef.current === null) startRef.current = timestamp;
      const elapsed = timestamp - startRef.current;
      const t = Math.min(elapsed / DURATION, 1);
      // ease-in-out cubic
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const next = currentRef.current.map((from, i) =>
        lerp(from, targetRef.current[i], ease),
      );
      setDisplayVals(next);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        currentRef.current = targetRef.current.slice();
        startRef.current = null;
      }
    },
    [],
  );

  useEffect(() => {
    targetRef.current = profileValues(activeKey);
    startRef.current = null;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [activeKey, animate]);

  const activeColor = PROFILE_COLOR[activeKey];

  // Ghost profiles
  const ghosts = ALL_PROFILES.filter((k) => k !== activeKey);

  return (
    <svg
      viewBox="0 0 360 360"
      className="w-full max-w-md mx-auto"
      aria-hidden
    >
      <defs>
        <filter id="nwr-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="nwr-dot-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Grid rings at 20/40/60/80/100 */}
      {[20, 40, 60, 80, 100].map((pct) => {
        const r = (pct / 100) * R;
        const pts = Array.from({ length: N }, (_, i) => octagonPoint(i, r));
        const d   = pts.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + " Z";
        return (
          <path
            key={pct}
            d={d}
            fill="none"
            stroke="rgba(232,196,102,0.13)"
            strokeWidth={pct === 100 ? 1.2 : 0.75}
          />
        );
      })}

      {/* Spokes */}
      {CAPACITIES.map((_, i) => {
        const [x, y] = octagonPoint(i, R);
        const hovered = hoveredAxis === i;
        return (
          <line
            key={i}
            x1={CX} y1={CY}
            x2={x.toFixed(1)} y2={y.toFixed(1)}
            stroke={hovered ? "rgba(232,196,102,0.55)" : "rgba(232,196,102,0.18)"}
            strokeWidth={hovered ? 1.2 : 0.7}
          />
        );
      })}

      {/* Ghost polygons — other profiles at low opacity */}
      {ghosts.map((k) => {
        const vals = profileValues(k);
        return (
          <path
            key={k}
            d={octagonPath(vals)}
            fill={`${PROFILE_COLOR[k]}18`}
            stroke={`${PROFILE_COLOR[k]}38`}
            strokeWidth={1}
          />
        );
      })}

      {/* Active profile polygon */}
      <path
        d={octagonPath(displayVals)}
        fill={`${activeColor}38`}
        stroke={activeColor}
        strokeWidth={2}
        filter="url(#nwr-glow)"
      />

      {/* Dots at each active profile vertex */}
      {displayVals.map((v, i) => {
        const [x, y] = octagonPoint(i, (v / 100) * R);
        const hovered = hoveredAxis === i;
        return (
          <circle
            key={i}
            cx={x.toFixed(2)} cy={y.toFixed(2)}
            r={hovered ? 5.5 : 4}
            fill={activeColor}
            filter="url(#nwr-dot-glow)"
            style={{ transition: "r 200ms" }}
          />
        );
      })}

      {/* Spoke labels (sym letters) */}
      {CAPACITIES.map((cap, i) => {
        const [lx, ly] = octagonPoint(i, LABEL_R);
        const hovered = hoveredAxis === i;
        return (
          <text
            key={i}
            x={lx.toFixed(1)}
            y={(ly + labelDy(i)).toFixed(1)}
            textAnchor={labelAnchor(i)}
            fontSize={hovered ? 14 : 11}
            fontFamily="JetBrains Mono, monospace"
            fill={hovered ? "#f3d77c" : "rgba(232,196,102,0.70)"}
            fontWeight={hovered ? 700 : 400}
            style={{ transition: "font-size 200ms, fill 200ms", cursor: "pointer" }}
            onMouseEnter={() => onVertexHover(i)}
            onMouseLeave={() => onVertexHover(null)}
          >
            {cap.sym}
          </text>
        );
      })}
    </svg>
  );
}

/* ── Axis detail card ────────────────────────────────────────────────────────── */
function AxisCard({
  idx,
  activeKey,
  hovered,
  onHover,
}: {
  idx: number;
  activeKey: ProfileKey;
  hovered: boolean;
  onHover: (i: number | null) => void;
}) {
  const { lang } = useLang();
  const cap = CAPACITIES[idx];

  return (
    <div
      className="rounded-xl p-3 transition-all duration-200 cursor-default"
      style={{
        background: hovered
          ? `linear-gradient(135deg, rgba(232,196,102,0.09), transparent)`
          : "rgba(255,255,255,0.03)",
        border: `1px solid ${hovered ? "rgba(232,196,102,0.35)" : "rgba(255,255,255,0.07)"}`,
      }}
      onMouseEnter={() => onHover(idx)}
      onMouseLeave={() => onHover(null)}
    >
      {/* Sym + Name */}
      <div className="flex items-baseline gap-2 mb-1.5">
        <span className="font-mono text-lg font-bold" style={{ color: "#f3d77c" }}>{cap.sym}</span>
        <span className="text-xs font-semibold text-ghost-100">
          <T v={cap.name} />
        </span>
      </div>
      {/* Gloss */}
      <p className="text-[0.62rem] text-ghost-400 leading-snug mb-2">
        <T v={cap.gloss} />
      </p>
      {/* 4 mini bars */}
      <div className="space-y-1">
        {ALL_PROFILES.map((k) => {
          const val    = cap[k];
          const color  = PROFILE_COLOR[k];
          const active = k === activeKey;
          const pName  = PROFILES.find((p) => p.key === k)!.name[lang];
          return (
            <div key={k} className="flex items-center gap-2">
              <span
                className="text-[0.52rem] font-mono w-16 truncate"
                style={{ color: active ? color : "rgba(255,255,255,0.25)" }}
              >
                {pName}
              </span>
              <div
                className="flex-1 h-1.5 rounded-full overflow-hidden"
                style={{ background: "rgba(255,255,255,0.07)" }}
              >
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${val}%`,
                    background: color,
                    opacity: active ? 1 : 0.28,
                  }}
                />
              </div>
              <span
                className="text-[0.52rem] font-mono w-5 text-right"
                style={{ color: active ? color : "rgba(255,255,255,0.22)" }}
              >
                {val}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── Main export ────────────────────────────────────────────────────────────── */
export default function NetworkWisdomRadar() {
  const { lang } = useLang();
  const [activeKey, setActiveKey] = useState<ProfileKey>("algorithmic");
  const [hoveredAxis, setHoveredAxis] = useState<number | null>(null);

  const activeProfile = PROFILES.find((p) => p.key === activeKey)!;
  const activeColor   = PROFILE_COLOR[activeKey];

  return (
    <section className="holo rounded-2xl p-6 md:p-10 space-y-7">

      {/* ── Subtitle ── */}
      <div className="space-y-2">
        <div className="label-mono text-[0.58rem] opacity-55">SYNTHESIS · NETWORK WISDOM</div>
        <p className="text-sm text-ghost-300 max-w-2xl leading-relaxed">
          <T v={{
            en: "Eight axes on which a network either tracks reality — or simply runs.",
            zh: "网络或追踪实在、或仅仅运转，所依据的八条轴。",
          }} />
        </p>
      </div>

      {/* ── Formula bar ── */}
      <FormulaBar lang={lang} />

      {/* ── Profile pills ── */}
      <div className="flex flex-wrap gap-2">
        {ALL_PROFILES.map((k) => (
          <ProfilePill
            key={k}
            pKey={k}
            active={activeKey === k}
            onClick={() => setActiveKey(k)}
          />
        ))}
      </div>

      {/* ── Radar ── */}
      <RadarSVG
        activeKey={activeKey}
        hoveredAxis={hoveredAxis}
        onVertexHover={setHoveredAxis}
      />

      {/* ── Profile description ── */}
      <div
        className="rounded-xl px-4 py-3 space-y-1"
        style={{
          background: `${activeColor}10`,
          border: `1px solid ${activeColor}30`,
        }}
      >
        <div className="text-xs font-semibold" style={{ color: activeColor }}>
          <T v={activeProfile.name} />
        </div>
        <p className="text-sm text-ghost-300 leading-relaxed">
          <T v={activeProfile.note} />
        </p>
      </div>

      {/* ── Axis detail grid ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {CAPACITIES.map((_, i) => (
          <AxisCard
            key={i}
            idx={i}
            activeKey={activeKey}
            hovered={hoveredAxis === i}
            onHover={setHoveredAxis}
          />
        ))}
      </div>

      {/* ── Closing quote ── */}
      <p
        className="display text-sm md:text-base italic text-center leading-relaxed"
        style={{ color: "#f3d77c", textShadow: "0 0 20px rgba(232,196,102,0.30)" }}
      >
        <T v={{
          en: "\"Every age believed its own information network was the wise one. Read across the four shapes, and ask which axes the algorithmic age has actually advanced.\"",
          zh: "\"每个时代都相信自己的信息网络是有智慧的。把四种形状读到一起，再问：算法时代究竟在哪些轴上真的进步了？\"",
        }} />
      </p>
    </section>
  );
}
