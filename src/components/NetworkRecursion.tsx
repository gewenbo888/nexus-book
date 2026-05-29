"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { T, useLang } from "./lang";
import { RECURSION_LAYERS, RecursionLayer } from "./content";

/* ── per-layer bespoke insight (binds / corrects) ──────────────────────────── */
type Insight = { en: string; zh: string };
const INSIGHTS: Record<string, Insight> = {
  signal: {
    en: "Binds: the irreducible act of one mind acknowledging another. Corrects: instantly — a misread gesture is corrected by the next.",
    zh: "绑定：一个心智承认另一个心智的不可化简之举。修正：即时——一个误读的手势由下一个手势纠正。",
  },
  story:  {
    en: "Binds: shared belief in something invisible — nation, god, money. Corrects: rarely, and slowly, through schism or satire.",
    zh: "绑定：对某种不可见之物的共同信念——国族、神祇、金钱。修正：罕有，且缓慢，通过分裂或讽刺。",
  },
  doc: {
    en: "Binds: the record that outlives the person who made it. Corrects: by amendment — if the institution allows.",
    zh: "绑定：比书写者更长寿的记录。修正：通过修正案——如果制度允许的话。",
  },
  inst: {
    en: "Binds: reputation, enforcement, ritual. Corrects: by reform — which takes generations and usually a crisis.",
    zh: "绑定：声誉、强制力、仪式。修正：通过改革——这需要数代人，通常还需要一场危机。",
  },
  mech: {
    en: "Binds: the agreement that we can be wrong and still hold together. Corrects: structurally — this is the layer Harari argues we must protect most.",
    zh: "绑定：我们可以犯错且仍然凝聚在一起的共识。修正：结构性地——赫拉利认为这是我们最必须守护的层级。",
  },
  press: {
    en: "Binds: a shared factual baseline across millions of strangers. Corrects: through retraction and competition — when it works.",
    zh: "绑定：亿万陌生人共享的事实基线。修正：通过撤稿与竞争——在它有效的时候。",
  },
  net: {
    en: "Binds: any two nodes that agree on a protocol. Corrects: chaotically — the architecture was built for resilience, not truth.",
    zh: "绑定：任意两个就协议达成一致的节点。修正：混乱地——这一架构是为韧性而建的，不是为真相。",
  },
  platform: {
    en: "Binds: a single feed ranking what billions see. Corrects: not by design — the objective was engagement, not error.",
    zh: "绑定：一条为亿万人排序所见内容的信息流。修正：并非设计使然——目标是互动，不是纠错。",
  },
  agent: {
    en: "Binds: an objective specified in code, pursued without fatigue. Corrects: not yet — the alignment problem is the open wound.",
    zh: "绑定：一个用代码指定的目标，在不疲倦地被追逐。修正：尚未——对齐问题是那道未愈合的伤口。",
  },
  future: {
    en: "Binds: delegation of steering itself. Corrects: unknown — no civilization has yet built this rung and survived to evaluate it.",
    zh: "绑定：对「掌舵」本身的委托。修正：未知——还没有文明建造了这一级梯阶并在之后还活着加以评估。",
  },
};

/* ── bespoke 32×32 symbols per layer ──────────────────────────────────────── */
function LayerIcon({ k, color }: { k: string; color: string }) {
  const s = { stroke: color, strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };
  switch (k) {
    case "signal":
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden>
          <circle cx="6" cy="16" r="3" {...s} />
          <circle cx="26" cy="16" r="3" {...s} />
          <line x1="9" y1="16" x2="19" y2="16" {...s} />
          <polyline points="17,13 22,16 17,19" {...s} />
        </svg>
      );
    case "story":
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden>
          {/* mouth */}
          <path d="M10 18 Q16 24 22 18" {...s} />
          {/* speech bubble */}
          <path d="M18 6 Q28 6 28 13 Q28 20 20 20 L16 24 L17 20 Q10 20 10 13 Q10 6 18 6Z" {...s} />
        </svg>
      );
    case "doc":
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden>
          <path d="M8 4 Q8 2 10 2 L24 2 Q26 2 26 4 L26 28 Q26 30 24 30 L8 30 Q6 30 6 28 L6 4Z" {...s} />
          <line x1="10" y1="10" x2="22" y2="10" {...s} />
          <line x1="10" y1="15" x2="22" y2="15" {...s} />
          <line x1="10" y1="20" x2="18" y2="20" {...s} />
          {/* scroll curl */}
          <path d="M6 28 Q6 32 10 30 Q14 28 14 24" stroke={color} strokeWidth="1.2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case "inst":
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden>
          {/* entablature */}
          <rect x="4" y="6" width="24" height="3" rx="0.5" {...s} />
          {/* base */}
          <rect x="4" y="27" width="24" height="3" rx="0.5" {...s} />
          {/* columns */}
          <line x1="9"  y1="9" x2="9"  y2="27" {...s} />
          <line x1="16" y1="9" x2="16" y2="27" {...s} />
          <line x1="23" y1="9" x2="23" y2="27" {...s} />
        </svg>
      );
    case "mech":
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden>
          <path d="M8 16 A8 8 0 1 1 24 16" {...s} />
          <polyline points="20 10 24 16 17 17" {...s} />
          {/* inner tick — correction mark */}
          <polyline points="12 16 15 19 20 13" stroke={color} strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "press":
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden>
          {/* folded newspaper */}
          <path d="M5 6 L22 6 L27 11 L27 28 L5 28 Z" {...s} />
          <path d="M22 6 L22 11 L27 11" {...s} />
          <line x1="9" y1="14" x2="23" y2="14" {...s} />
          <line x1="9" y1="18" x2="23" y2="18" />
          <line x1="9" y1="22" x2="18" y2="22" stroke={color} strokeWidth="1.5" />
        </svg>
      );
    case "net":
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden>
          <circle cx="16" cy="16" r="3" {...s} />
          <circle cx="6"  cy="8"  r="2.5" {...s} />
          <circle cx="26" cy="8"  r="2.5" {...s} />
          <circle cx="6"  cy="24" r="2.5" {...s} />
          <circle cx="26" cy="24" r="2.5" {...s} />
          <line x1="16" y1="13" x2="8"  y2="10" {...s} />
          <line x1="16" y1="13" x2="24" y2="10" {...s} />
          <line x1="16" y1="19" x2="8"  y2="22" {...s} />
          <line x1="16" y1="19" x2="24" y2="22" {...s} />
          <line x1="8" y1="9" x2="24" y2="23" stroke={color} strokeWidth="0.8" opacity="0.35" />
        </svg>
      );
    case "platform":
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden>
          {/* stacked layers */}
          <rect x="4" y="22" width="24" height="4" rx="1" {...s} />
          <rect x="7" y="16" width="18" height="4" rx="1" {...s} />
          <rect x="10" y="10" width="12" height="4" rx="1" {...s} />
          {/* gear tooth hint on top layer */}
          <circle cx="16" cy="12" r="1.4" fill={color} opacity="0.7" />
        </svg>
      );
    case "agent":
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden>
          <rect x="7" y="7" width="18" height="18" rx="2" {...s} />
          {/* chip pins */}
          <line x1="7" y1="12" x2="4"  y2="12" {...s} strokeWidth={1.2} />
          <line x1="7" y1="16" x2="4"  y2="16" {...s} strokeWidth={1.2} />
          <line x1="7" y1="20" x2="4"  y2="20" {...s} strokeWidth={1.2} />
          <line x1="25" y1="12" x2="28" y2="12" {...s} strokeWidth={1.2} />
          <line x1="25" y1="16" x2="28" y2="16" {...s} strokeWidth={1.2} />
          <line x1="25" y1="20" x2="28" y2="20" {...s} strokeWidth={1.2} />
          {/* brain curves */}
          <path d="M12 14 Q13 11 16 12 Q19 11 20 14 Q22 15 21 18 Q20 20 16 20 Q12 20 11 18 Q10 15 12 14Z" stroke={color} strokeWidth="1.1" fill="none" />
        </svg>
      );
    case "future":
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden>
          {/* horizon line */}
          <line x1="4" y1="22" x2="28" y2="22" {...s} />
          {/* sun */}
          <circle cx="16" cy="20" r="4" {...s} />
          {/* rays */}
          <line x1="16" y1="14" x2="16" y2="11" {...s} strokeWidth={1.2} />
          <line x1="21.6" y1="15.4" x2="23.8" y2="13.2" {...s} strokeWidth={1.2} />
          <line x1="10.4" y1="15.4" x2="8.2"  y2="13.2" {...s} strokeWidth={1.2} />
          {/* silhouette */}
          <path d="M12 22 Q14 17 16 16 Q18 17 20 22" stroke={color} strokeWidth="1.3" fill="none" />
        </svg>
      );
    default:
      return null;
  }
}

/* ── Main component ────────────────────────────────────────────────────────── */
const BAND_H = 44;
const TOTAL_H = BAND_H * 10;
const AUTO_INTERVAL = 3500;

export default function NetworkRecursion() {
  const [active, setActive] = useState(4); // default: mech (index 4)
  const [playing, setPlaying] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const { lang } = useLang();

  const prev = useCallback(() => setActive((i) => (i === 0 ? 9 : i - 1)), []);
  const next = useCallback(() => setActive((i) => (i === 9 ? 0 : i + 1)), []);

  /* auto-play */
  useEffect(() => {
    if (playing) {
      timerRef.current = setInterval(() => setActive((i) => (i === 9 ? 0 : i + 1)), AUTO_INTERVAL);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [playing]);

  /* keyboard */
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft" || e.key === "ArrowUp")   { e.preventDefault(); prev(); }
      if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); next(); }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  const layer: RecursionLayer = RECURSION_LAYERS[active];
  const insight = INSIGHTS[layer.k];

  return (
    <div className="holo rounded-2xl p-6 md:p-8 space-y-6">
      {/* ── Gold quote bar ─────────────────────────────────────────────────── */}
      <blockquote
        className="display text-base md:text-lg italic leading-snug text-center px-2"
        style={{ color: "#f3d77c", textShadow: "0 0 24px rgba(232,196,102,0.28)" }}
      >
        <T v={{
          en: '"At every scale, the same project: information binding minds into a network capable of acting in concert."',
          zh: '"在每一个尺度上，同一项工程：信息把心智绑成一个能够协同行动的网络。"',
        }} />
      </blockquote>

      {/* ── Two-column layout ──────────────────────────────────────────────── */}
      <div className="flex flex-col md:flex-row gap-6">

        {/* ── LEFT: substrate ladder (SVG) ─────────────────────────────────── */}
        <div className="shrink-0 md:w-64">
          <svg
            viewBox={`0 0 256 ${TOTAL_H}`}
            width="256"
            height={TOTAL_H}
            style={{ display: "block", maxWidth: "100%" }}
            aria-label="Recursive network ladder"
          >
            {RECURSION_LAYERS.map((l, i) => {
              const y = i * BAND_H;
              const isActive = i === active;
              return (
                <g
                  key={l.k}
                  onClick={() => setActive(i)}
                  style={{ cursor: "pointer" }}
                  role="button"
                  aria-label={l.name[lang]}
                  aria-pressed={isActive}
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActive(i); } }}
                >
                  {/* band fill */}
                  <rect
                    x="0" y={y} width="256" height={BAND_H}
                    fill={l.color}
                    fillOpacity={isActive ? 0.22 : 0.09}
                  />
                  {/* gold outline when active */}
                  {isActive && (
                    <rect
                      x="1" y={y + 0.5} width="254" height={BAND_H - 1}
                      fill="none"
                      stroke="#e8c466"
                      strokeWidth="1.5"
                      rx="2"
                    />
                  )}
                  {/* index number */}
                  <text
                    x="10" y={y + BAND_H / 2 + 5}
                    fontFamily="'JetBrains Mono', monospace"
                    fontSize="9"
                    fill={isActive ? "#e8c466" : "#776c54"}
                    letterSpacing="0.05em"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </text>
                  {/* active glow dot */}
                  {isActive && (
                    <circle cx="28" cy={y + BAND_H / 2} r="3.5" fill={l.color} opacity="0.9" />
                  )}
                  {/* bespoke icon at x=38 */}
                  <g transform={`translate(36, ${y + BAND_H / 2 - 16})`}>
                    <LayerIcon k={l.k} color={isActive ? l.color : l.color + "99"} />
                  </g>
                  {/* layer name */}
                  <text
                    x="76" y={y + BAND_H / 2 + 5}
                    fontFamily="'Cormorant Garamond', 'Cormorant', serif"
                    fontSize={isActive ? "14" : "13"}
                    fontWeight={isActive ? "600" : "400"}
                    fill={isActive ? "#f6efde" : "#a8997a"}
                  >
                    {l.name[lang]}
                  </text>
                  {/* subtle bottom divider */}
                  {i < 9 && (
                    <line x1="0" y1={y + BAND_H} x2="256" y2={y + BAND_H} stroke="#e8c46610" strokeWidth="1" />
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* ── RIGHT: detail panel ──────────────────────────────────────────── */}
        <div className="flex-1 min-w-0 flex flex-col gap-4">
          {/* heading in layer color */}
          <div>
            <p className="label-mono text-[0.6rem] opacity-50 mb-1">
              {String(active + 1).padStart(2, "0")} / 10
            </p>
            <h3
              className="display text-3xl md:text-4xl leading-tight"
              style={{ color: layer.color, textShadow: `0 0 28px ${layer.color}44` }}
            >
              <T v={layer.name} />
            </h3>
            <p className="label-mono text-[0.65rem] tracking-widest mt-2 opacity-60">
              <T v={layer.scale} />
            </p>
          </div>

          {/* move description */}
          <p className="text-sm leading-relaxed text-ghost-200">
            <T v={layer.move} />
          </p>

          {/* insight box */}
          <div
            className="rounded-lg p-4 space-y-1"
            style={{
              background: `${layer.color}0d`,
              borderLeft: `3px solid ${layer.color}55`,
            }}
          >
            <p className="label-mono text-[0.6rem] opacity-50 mb-2">
              <T v={{ en: "WHAT BINDS · WHAT CORRECTS", zh: "何以绑定 · 何以修正" }} />
            </p>
            <p className="text-sm leading-relaxed text-ghost-100">
              {insight ? insight[lang as "en" | "zh"] : ""}
            </p>
          </div>
        </div>
      </div>

      {/* ── Controls row ────────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-3">
        {/* nav buttons + auto-play */}
        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={prev}
            className="label-mono text-[0.65rem] px-4 py-2 rounded border border-ghost-700 text-ghost-300
                       hover:border-vital-500 hover:text-vital-400 transition"
            aria-label="Previous layer"
          >
            ← <T v={{ en: "Previous", zh: "上一层" }} />
          </button>
          <button
            onClick={next}
            className="label-mono text-[0.65rem] px-4 py-2 rounded border border-ghost-700 text-ghost-300
                       hover:border-vital-500 hover:text-vital-400 transition"
            aria-label="Next layer"
          >
            <T v={{ en: "Next", zh: "下一层" }} /> →
          </button>
          <button
            onClick={() => setPlaying((p) => !p)}
            className="label-mono text-[0.65rem] px-4 py-2 rounded border transition"
            style={playing
              ? { borderColor: "#e8c466", color: "#e8c466", background: "rgba(232,196,102,0.08)" }
              : { borderColor: "#3a3528", color: "#776c54" }
            }
            aria-pressed={playing}
            aria-label={playing ? "Pause auto-play" : "Start auto-play"}
          >
            {playing
              ? <T v={{ en: "⏸ Pause", zh: "⏸ 暂停" }} />
              : <T v={{ en: "▶ Auto", zh: "▶ 自动" }} />
            }
          </button>
        </div>

        {/* progress dots */}
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Layer progress">
          {RECURSION_LAYERS.map((l, i) => (
            <button
              key={l.k}
              onClick={() => setActive(i)}
              role="tab"
              aria-selected={i === active}
              aria-label={l.name[lang]}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === active ? "28px" : "8px",
                height: "8px",
                background: i === active ? "#e8c466" : "#3a3528",
              }}
            />
          ))}
        </div>

        {/* footnote label */}
        <p className="label-mono text-[0.58rem] opacity-40">
          <T v={{ en: "Same principle, every substrate", zh: "同一原理，每一种载体" }} />
        </p>
      </div>

      {/* ── Closing footnote ────────────────────────────────────────────────── */}
      <p
        className="display text-sm md:text-base italic leading-relaxed text-center border-t pt-5"
        style={{ color: "#fae4a3", borderColor: "rgba(232,196,102,0.15)", opacity: 0.75 }}
      >
        <T v={{
          en: '"The question is no longer whether to build the ladder. The question is at which rung the steering wheel is finally handed off."',
          zh: '"问题已不再是要不要造这把梯子。问题是：方向盘在第几级被交了出去。"',
        }} />
      </p>
    </div>
  );
}
