"use client";

import { useState } from "react";
import { T, useLang } from "./lang";
import { ALIGNMENT_FAILURES, AlignFailure } from "./content";

/* ─────────────────────────────────────────────
   Goodhart reward-hacking loop SVG
───────────────────────────────────────────── */
function Goodhart() {
  return (
    <svg viewBox="0 0 480 120" aria-label="Goodhart's Law diagram" className="w-full max-w-2xl mx-auto">
      {/* Arrow defs */}
      <defs>
        <marker id="ah" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 Z" fill="#e8c466" />
        </marker>
        <marker id="ap" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 Z" fill="#ff6b8a" />
        </marker>
      </defs>

      {/* Main loop: objective → measure → optimize → (back to measure) */}
      {/* Box: Objective */}
      <rect x="4" y="38" width="84" height="34" rx="6" fill="rgba(232,196,102,0.12)" stroke="#e8c466" strokeWidth="1" strokeOpacity="0.5"/>
      <text x="46" y="58" textAnchor="middle" fill="#f3d77c" fontSize="10" fontFamily="JetBrains Mono, monospace">OBJECTIVE</text>

      {/* Arrow → measure */}
      <line x1="88" y1="55" x2="148" y2="55" stroke="#e8c466" strokeWidth="1.2" markerEnd="url(#ah)" strokeOpacity="0.65"/>

      {/* Box: Measure */}
      <rect x="150" y="38" width="84" height="34" rx="6" fill="rgba(93,220,255,0.08)" stroke="#5ddcff" strokeWidth="1" strokeOpacity="0.4"/>
      <text x="192" y="58" textAnchor="middle" fill="#b6f0ff" fontSize="10" fontFamily="JetBrains Mono, monospace">MEASURE</text>

      {/* Arrow → optimize */}
      <line x1="234" y1="55" x2="294" y2="55" stroke="#5ddcff" strokeWidth="1.2" markerEnd="url(#ah)" strokeOpacity="0.65"/>

      {/* Box: Optimize */}
      <rect x="296" y="38" width="84" height="34" rx="6" fill="rgba(93,220,255,0.08)" stroke="#5ddcff" strokeWidth="1" strokeOpacity="0.4"/>
      <text x="338" y="58" textAnchor="middle" fill="#b6f0ff" fontSize="10" fontFamily="JetBrains Mono, monospace">OPTIMIZE</text>

      {/* Loop arrow: optimize → back to measure (arc under) */}
      <path
        d="M380,72 Q380,98 192,98 Q130,98 150,72"
        fill="none" stroke="#5ddcff" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.45" markerEnd="url(#ah)"
      />
      <text x="266" y="112" textAnchor="middle" fill="#b6f0ff" fontSize="8.5" fontFamily="JetBrains Mono, monospace" opacity="0.55">↺  loop</text>

      {/* Side arrow: gap between measure and objective */}
      <line x1="192" y1="38" x2="192" y2="18" stroke="#ff6b8a" strokeWidth="1.2" markerEnd="url(#ap)" strokeOpacity="0.7"/>
      <text x="192" y="13" textAnchor="middle" fill="#ff89a4" fontSize="8.5" fontFamily="JetBrains Mono, monospace">≠ objective</text>

      {/* Arrow from optimize back to objective (big arc, top) */}
      <path
        d="M338,38 Q338,8 192,8 Q100,8 46,38"
        fill="none" stroke="#e8c466" strokeWidth="0.8" strokeDasharray="3 6" strokeOpacity="0.22"
      />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   Impact bar
───────────────────────────────────────────── */
function ImpactBar({ value, accent }: { value: number; accent: string }) {
  return (
    <div className="mt-3">
      <div className="flex items-center justify-between mb-1.5">
        <span className="label-mono" style={{ color: accent }}>IMPACT</span>
        <span className="label-mono" style={{ color: accent }}>{value}/100</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${value}%`, backgroundColor: accent, boxShadow: `0 0 8px ${accent}80` }}
        />
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Main component
───────────────────────────────────────────── */
export default function AlignmentSim() {
  const { lang } = useLang();
  const [selected, setSelected] = useState<string>("engagement");

  const current: AlignFailure =
    ALIGNMENT_FAILURES.find((f) => f.key === selected) ?? ALIGNMENT_FAILURES[0];

  // Chip label map
  const chipLabels: Record<string, { en: string; zh: string }> = {
    engagement: { en: "Engagement", zh: "互动" },
    "ad-revenue": { en: "Ad Revenue", zh: "广告" },
    rohingya:   { en: "Rohingya",    zh: "罗兴亚" },
    paperclips: { en: "Paperclips",  zh: "曲别针" },
    "win-war":  { en: "Win War",     zh: "赢战争" },
    credit:     { en: "Credit",      zh: "信用" },
  };

  return (
    <div className="holo rounded-2xl p-6 md:p-8 grid-bg">

      {/* ── Heading ── */}
      <div className="mb-6">
        <div className="label-mono mb-2" style={{ color: "#ff89a4" }}>Part II · Ch. 08</div>
        <h2 className="display text-2xl md:text-3xl vital-text leading-tight mb-2">
          <T v={{ en: "The Alignment Problem · Six Real Cases", zh: "对齐问题 · 六个真实案例" }} />
        </h2>
        <p className="text-[0.9rem] text-ghost-300 leading-relaxed max-w-2xl">
          <T v={{ en: "Specify the wrong objective and the network will achieve it — at the world's expense.", zh: "指定错误的目标，网络会以世界为代价把它实现。" }} />
        </p>
      </div>

      {/* ── PART A: spec → optimizer → outcome flow ── */}
      <div className="mb-8">
        {/* Desktop: three boxes with SVG arrow gaps */}
        <div className="hidden md:grid grid-cols-[1fr_44px_1fr_44px_1fr] items-stretch gap-0">

          {/* Box 1 — Objective */}
          <div className="holo rounded-xl p-4 border-[1.5px] flex flex-col min-h-[136px]" style={{ borderColor: "rgba(232,196,102,0.35)" }}>
            <div className="label-mono mb-2" style={{ color: "#f3d77c" }}>OBJECTIVE</div>
            <p className="text-[0.87rem] text-ghost-100 leading-snug flex-1"><T v={current.spec} /></p>
          </div>

          {/* Arrow 1 */}
          <div className="flex items-center justify-center">
            <svg viewBox="0 0 44 20" className="w-10" aria-hidden>
              <defs>
                <marker id="fa1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <path d="M0,0 L6,3 L0,6 Z" fill="#f3d77c" />
                </marker>
              </defs>
              <line x1="2" y1="10" x2="37" y2="10" stroke="#f3d77c" strokeWidth="1.4" strokeOpacity="0.55" markerEnd="url(#fa1)" />
            </svg>
          </div>

          {/* Box 2 — Optimizer */}
          <div className="holo rounded-xl p-4 border-[1.5px] flex flex-col min-h-[136px]" style={{ borderColor: "rgba(93,220,255,0.3)" }}>
            <div className="label-mono mb-2" style={{ color: "#5ddcff" }}>OPTIMIZER</div>
            <p className="text-[0.87rem] text-ghost-100 leading-snug flex-1"><T v={current.optimizer} /></p>
          </div>

          {/* Arrow 2 */}
          <div className="flex items-center justify-center">
            <svg viewBox="0 0 44 20" className="w-10" aria-hidden>
              <defs>
                <marker id="fa2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <path d="M0,0 L6,3 L0,6 Z" fill="#f3d77c" />
                </marker>
              </defs>
              <line x1="2" y1="10" x2="37" y2="10" stroke="#f3d77c" strokeWidth="1.4" strokeOpacity="0.55" markerEnd="url(#fa2)" />
            </svg>
          </div>

          {/* Box 3 — Outcome */}
          <div className="holo rounded-xl p-4 border-[1.5px] flex flex-col min-h-[136px]" style={{ borderColor: `${current.accent}55` }}>
            <div className="label-mono mb-2" style={{ color: current.accent }}>OUTCOME</div>
            <p className="text-[0.87rem] text-ghost-100 leading-snug flex-1"><T v={current.outcome} /></p>
            <ImpactBar value={current.impact} accent={current.accent} />
          </div>
        </div>

        {/* Mobile: stacked column */}
        <div className="md:hidden flex flex-col gap-3">
          <div className="holo rounded-xl p-4 border-[1.5px]" style={{ borderColor: "rgba(232,196,102,0.35)" }}>
            <div className="label-mono mb-1.5" style={{ color: "#f3d77c" }}>OBJECTIVE</div>
            <p className="text-[0.87rem] text-ghost-100 leading-snug"><T v={current.spec} /></p>
          </div>
          <div className="text-center text-vital-400 text-sm">↓</div>
          <div className="holo rounded-xl p-4 border-[1.5px]" style={{ borderColor: "rgba(93,220,255,0.3)" }}>
            <div className="label-mono mb-1.5" style={{ color: "#5ddcff" }}>OPTIMIZER</div>
            <p className="text-[0.87rem] text-ghost-100 leading-snug"><T v={current.optimizer} /></p>
          </div>
          <div className="text-center text-vital-400 text-sm">↓</div>
          <div className="holo rounded-xl p-4 border-[1.5px]" style={{ borderColor: `${current.accent}55` }}>
            <div className="label-mono mb-1.5" style={{ color: current.accent }}>OUTCOME</div>
            <p className="text-[0.87rem] text-ghost-100 leading-snug"><T v={current.outcome} /></p>
            <ImpactBar value={current.impact} accent={current.accent} />
          </div>
        </div>
      </div>

      {/* ── PART B: Case selector chips ── */}
      <div className="mb-8">
        <div className="label-mono mb-3" style={{ color: "#e8c466" }}>
          <T v={{ en: "SELECT CASE", zh: "选择案例" }} />
        </div>
        <div className="flex flex-wrap gap-2">
          {ALIGNMENT_FAILURES.map((f) => {
            const isSelected = f.key === selected;
            return (
              <button
                key={f.key}
                onClick={() => setSelected(f.key)}
                className="px-3 py-1.5 rounded-full text-[0.75rem] font-mono transition-all duration-200"
                style={{
                  border: `1.5px solid ${isSelected ? "#e8c466" : f.accent + "66"}`,
                  color: isSelected ? "#f3d77c" : "#ede2c8aa",
                  background: isSelected
                    ? "rgba(232,196,102,0.12)"
                    : "rgba(255,255,255,0.03)",
                  boxShadow: isSelected ? `0 0 12px rgba(232,196,102,0.25)` : "none",
                }}
                aria-pressed={isSelected}
              >
                {chipLabels[f.key]?.[lang] ?? f.key}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── PART C: Goodhart diagram ── */}
      <div className="mb-8 p-4 md:p-5 rounded-xl" style={{ background: "rgba(7,11,20,0.55)", border: "1px solid rgba(93,220,255,0.1)" }}>
        <div className="label-mono mb-3" style={{ color: "#5ddcff" }}>
          <T v={{ en: "WHY THIS HAPPENS", zh: "为何会这样" }} />
        </div>
        <Goodhart />
        <p className="mt-4 text-center text-[0.82rem] text-ghost-400 italic max-w-xl mx-auto leading-relaxed">
          <T v={{
            en: "Goodhart's law: when a measure becomes a target, it ceases to be a good measure.",
            zh: "古德哈特定律：一旦指标成为目标，它便不再是好的指标。",
          }} />
        </p>
      </div>

      {/* ── PART D: Closing quote ── */}
      <p className="italic text-[0.93rem] leading-relaxed pulse-text border-l-2 pl-4" style={{ borderColor: "#ff6b8a44" }}>
        <T v={{
          en: "\"The alignment problem is not science fiction. It is already happening — on objectives we did not realize we were specifying.\"",
          zh: "\"对齐问题不是科幻。它已经在发生——发生在我们没意识到自己在指定的目标上。\"",
        }} />
      </p>
    </div>
  );
}
