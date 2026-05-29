"use client";

import { useState } from "react";
import { T, useLang } from "./lang";
import { NETWORK_ERAS, NetEra } from "./content";

/* ─── Correction-strength values per era ─── */
const CORRECTION_STRENGTH: Record<string, number> = {
  oral: 30,
  scriptural: 22,
  print: 70,
  computer: 40,
};

/* ─── Logarithmic x-position for the time axis ─── */
// Anchor dates in years-before-2024:
//   oral:       ~72,024 years ago
//   scriptural: ~5,024 years ago
//   print:      ~574 years ago
//   computer:   ~74 years ago
const ERA_YEARS_AGO = [72024, 5024, 574, 74];
const LOG_MIN = Math.log10(ERA_YEARS_AGO[ERA_YEARS_AGO.length - 1]);
const LOG_MAX = Math.log10(ERA_YEARS_AGO[0]);

function logPos(yearsAgo: number): number {
  // Returns 0 (left) → 1 (right) reversed: older = left, recent = right
  const t = (Math.log10(yearsAgo) - LOG_MIN) / (LOG_MAX - LOG_MIN);
  return 1 - t; // flip so oral is on left
}

const ERA_X = ERA_YEARS_AGO.map(logPos); // [0..1] fractions

/* ─── Era SVG icons ─── */
function OralIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 50 50" width={50} height={50} aria-hidden>
      {/* mouth / lips */}
      <ellipse cx="25" cy="28" rx="12" ry="7" fill="none" stroke={color} strokeWidth="1.6" />
      <path d="M13 28 Q25 38 37 28" fill={color} fillOpacity="0.18" stroke="none" />
      <line x1="25" y1="21" x2="25" y2="35" stroke={color} strokeWidth="0.8" strokeOpacity="0.5" />
      {/* sound waves */}
      <path d="M41 22 Q47 28 41 34" fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />
      <path d="M44 18 Q53 28 44 38" fill="none" stroke={color} strokeWidth="1.0" strokeLinecap="round" opacity="0.45" />
      <path d="M9 22 Q3 28 9 34" fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />
      <path d="M6 18 Q-3 28 6 38" fill="none" stroke={color} strokeWidth="1.0" strokeLinecap="round" opacity="0.45" />
      {/* small dot — the speaker */}
      <circle cx="25" cy="13" r="4" fill={color} fillOpacity="0.7" />
      <line x1="25" y1="17" x2="25" y2="21" stroke={color} strokeWidth="1.4" />
    </svg>
  );
}

function ScripturalIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 50 50" width={50} height={50} aria-hidden>
      {/* scroll body */}
      <rect x="10" y="14" width="30" height="24" rx="2" fill="none" stroke={color} strokeWidth="1.5" />
      <rect x="10" y="14" width="30" height="24" rx="2" fill={color} fillOpacity="0.08" />
      {/* scroll rollers */}
      <rect x="7" y="11" width="6" height="30" rx="3" fill="none" stroke={color} strokeWidth="1.4" />
      <rect x="37" y="11" width="6" height="30" rx="3" fill="none" stroke={color} strokeWidth="1.4" />
      {/* text lines */}
      <line x1="16" y1="21" x2="34" y2="21" stroke={color} strokeWidth="1.2" strokeOpacity="0.7" />
      <line x1="16" y1="25" x2="34" y2="25" stroke={color} strokeWidth="1.2" strokeOpacity="0.7" />
      <line x1="16" y1="29" x2="28" y2="29" stroke={color} strokeWidth="1.2" strokeOpacity="0.7" />
    </svg>
  );
}

function PrintIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 50 50" width={50} height={50} aria-hidden>
      {/* press body */}
      <rect x="8" y="28" width="34" height="16" rx="2" fill="none" stroke={color} strokeWidth="1.5" />
      <rect x="8" y="28" width="34" height="16" rx="2" fill={color} fillOpacity="0.08" />
      {/* platen arm */}
      <rect x="18" y="12" width="14" height="18" rx="1.5" fill="none" stroke={color} strokeWidth="1.4" />
      <rect x="18" y="12" width="14" height="18" rx="1.5" fill={color} fillOpacity="0.12" />
      {/* screw */}
      <line x1="25" y1="6" x2="25" y2="12" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <line x1="22" y1="6" x2="28" y2="6" stroke={color} strokeWidth="2" strokeLinecap="round" />
      {/* text lines on bed */}
      <line x1="13" y1="33" x2="37" y2="33" stroke={color} strokeWidth="1.1" strokeOpacity="0.65" />
      <line x1="13" y1="37" x2="37" y2="37" stroke={color} strokeWidth="1.1" strokeOpacity="0.65" />
      <line x1="13" y1="41" x2="27" y2="41" stroke={color} strokeWidth="1.1" strokeOpacity="0.65" />
    </svg>
  );
}

function ComputerIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 50 50" width={50} height={50} aria-hidden>
      {/* chip outline */}
      <rect x="12" y="12" width="26" height="26" rx="3" fill="none" stroke={color} strokeWidth="1.5" />
      <rect x="12" y="12" width="26" height="26" rx="3" fill={color} fillOpacity="0.08" />
      {/* pins left */}
      <line x1="7" y1="18" x2="12" y2="18" stroke={color} strokeWidth="1.3" />
      <line x1="7" y1="24" x2="12" y2="24" stroke={color} strokeWidth="1.3" />
      <line x1="7" y1="30" x2="12" y2="30" stroke={color} strokeWidth="1.3" />
      {/* pins right */}
      <line x1="38" y1="18" x2="43" y2="18" stroke={color} strokeWidth="1.3" />
      <line x1="38" y1="24" x2="43" y2="24" stroke={color} strokeWidth="1.3" />
      <line x1="38" y1="30" x2="43" y2="30" stroke={color} strokeWidth="1.3" />
      {/* neural net nodes */}
      <circle cx="19" cy="19" r="2.2" fill={color} fillOpacity="0.8" />
      <circle cx="19" cy="31" r="2.2" fill={color} fillOpacity="0.8" />
      <circle cx="25" cy="25" r="2.8" fill={color} />
      <circle cx="31" cy="19" r="2.2" fill={color} fillOpacity="0.8" />
      <circle cx="31" cy="31" r="2.2" fill={color} fillOpacity="0.8" />
      {/* connections */}
      <line x1="19" y1="19" x2="25" y2="25" stroke={color} strokeWidth="0.9" strokeOpacity="0.6" />
      <line x1="19" y1="31" x2="25" y2="25" stroke={color} strokeWidth="0.9" strokeOpacity="0.6" />
      <line x1="31" y1="19" x2="25" y2="25" stroke={color} strokeWidth="0.9" strokeOpacity="0.6" />
      <line x1="31" y1="31" x2="25" y2="25" stroke={color} strokeWidth="0.9" strokeOpacity="0.6" />
    </svg>
  );
}

function EraIcon({ eraKey, color }: { eraKey: string; color: string }) {
  switch (eraKey) {
    case "oral":        return <OralIcon color={color} />;
    case "scriptural":  return <ScripturalIcon color={color} />;
    case "print":       return <PrintIcon color={color} />;
    case "computer":    return <ComputerIcon color={color} />;
    default:            return null;
  }
}

/* ─── Era date labels (always English short-form, for the axis) ─── */
const ERA_AXIS_LABELS = ["~70k BCE", "~3000 BCE", "1450", "1950"];

/* ─── Correction bar label ─── */
const CORRECTION_LABEL = {
  en: "Correction strength (illustrative)",
  zh: "修正能力强度（示意）",
};

export default function NetworkEvolution() {
  const [active, setActive] = useState(2); // default: print
  const { lang } = useLang();

  const TIMELINE_W = 720;
  const TIMELINE_H = 28;
  const DOT_R = 6;

  return (
    <div className="holo rounded-2xl p-6 md:p-8">
      {/* ── Heading ── */}
      <div className="mb-1">
        <div className="label-mono mb-3 text-vital-400">
          <T v={{ en: "Part I · Synthesis", zh: "第一部分 · 综合" }} />
        </div>
        <h2 className="display text-2xl text-ghost-50 md:text-3xl lg:text-4xl">
          <T v={{ en: "Four Ages of the Information Network", zh: "信息网络的四个时代" }} />
        </h2>
        <p className="mt-2 text-sm text-ghost-300 md:text-base italic">
          <T v={{ en: "What each age could transmit — and how it tried to correct itself.", zh: "每个时代能传递什么——以及它如何尝试修正自己。" }} />
        </p>
      </div>

      {/* ── Time axis (SVG, logarithmic) ── */}
      <div className="mt-8 w-full overflow-x-auto">
        <div className="min-w-[540px]">
          <svg
            viewBox={`0 0 ${TIMELINE_W} ${TIMELINE_H + 8}`}
            className="w-full"
            aria-hidden
            style={{ height: 44 }}
          >
            {/* axis line */}
            <line
              x1={24} y1={TIMELINE_H / 2}
              x2={TIMELINE_W - 24} y2={TIMELINE_H / 2}
              stroke="#e8c46644" strokeWidth="1"
            />
            {/* era dots + vertical connectors */}
            {ERA_X.map((xFrac, i) => {
              const cx = 24 + xFrac * (TIMELINE_W - 48);
              const era = NETWORK_ERAS[i];
              const isActive = i === active;
              return (
                <g key={era.key} style={{ cursor: "pointer" }} onClick={() => setActive(i)}>
                  {/* glow for active */}
                  {isActive && (
                    <circle cx={cx} cy={TIMELINE_H / 2} r={DOT_R + 5} fill={era.accent} fillOpacity="0.18" />
                  )}
                  <circle
                    cx={cx} cy={TIMELINE_H / 2} r={DOT_R}
                    fill={isActive ? era.accent : "#1c2542"}
                    stroke={era.accent}
                    strokeWidth={isActive ? 2 : 1.2}
                  />
                  {/* tick down */}
                  <line
                    x1={cx} y1={TIMELINE_H / 2 + DOT_R}
                    x2={cx} y2={TIMELINE_H + 8}
                    stroke={era.accent} strokeWidth="1" strokeOpacity="0.5"
                  />
                </g>
              );
            })}
          </svg>

          {/* axis date labels — positioned to match SVG dots */}
          <div className="relative" style={{ height: 18 }}>
            {ERA_X.map((xFrac, i) => {
              const leftPct = `calc(${(24 + xFrac * (TIMELINE_W - 48)) / TIMELINE_W * 100}% )`;
              return (
                <span
                  key={i}
                  className="label-mono absolute text-[0.55rem] text-ghost-500 -translate-x-1/2"
                  style={{ left: leftPct, top: 0 }}
                >
                  {ERA_AXIS_LABELS[i]}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Four lanes ── */}
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {NETWORK_ERAS.map((era: NetEra, i: number) => {
          const isActive = i === active;
          return (
            <button
              key={era.key}
              onClick={() => setActive(i)}
              className="group relative rounded-xl border p-4 text-left transition-all duration-200 focus:outline-none"
              style={{
                borderColor: isActive ? era.accent : `${era.accent}30`,
                background: isActive
                  ? `linear-gradient(155deg, ${era.accent}12, rgba(7,11,20,0.85))`
                  : "linear-gradient(155deg, rgba(28,37,66,0.4), rgba(7,11,20,0.7))",
                boxShadow: isActive ? `0 0 28px -8px ${era.accent}60` : "none",
              }}
              aria-pressed={isActive}
            >
              {/* icon */}
              <div className="mb-3 opacity-90">
                <EraIcon eraKey={era.key} color={era.accent} />
              </div>

              {/* era name */}
              <div
                className="display text-base font-semibold leading-tight md:text-lg"
                style={{ color: era.accent }}
              >
                <T v={era.era} />
              </div>

              {/* medium */}
              <div className="mt-1 text-[0.7rem] font-mono tracking-widest uppercase text-ghost-500">
                <T v={era.medium} />
              </div>

              {/* what */}
              <p className="mt-3 text-xs leading-relaxed text-ghost-200">
                <T v={era.what} />
              </p>

              {/* transmits */}
              <div className="mt-3">
                <span className="label-mono" style={{ color: `${era.accent}aa` }}>
                  {lang === "zh" ? "传递：" : "Transmits:"}
                </span>
                <span className="ml-1 text-[0.72rem] text-ghost-300">
                  <T v={era.transmits} />
                </span>
              </div>

              {/* corrects */}
              <div className="mt-2">
                <span className="text-[0.68rem] italic text-ghost-500">
                  {lang === "zh" ? "修正方式：" : "Corrects via:"}
                </span>
                <span className="ml-1 text-[0.72rem] italic text-ghost-400">
                  <T v={era.corrects} />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* ── Correction-strength bar chart ── */}
      <div className="mt-10">
        <div className="label-mono mb-3 text-ghost-500">
          {CORRECTION_LABEL[lang]}
        </div>
        <div className="space-y-2">
          {NETWORK_ERAS.map((era: NetEra, i: number) => {
            const val = CORRECTION_STRENGTH[era.key] ?? 0;
            return (
              <div key={era.key} className="flex items-center gap-3">
                <div
                  className="w-24 shrink-0 text-right text-[0.68rem] font-mono uppercase tracking-wider"
                  style={{ color: era.accent }}
                >
                  {lang === "zh"
                    ? (["口头", "经文", "印刷", "算法"] as const)[i]
                    : (["Oral", "Scriptural", "Print", "Algorithmic"] as const)[i]}
                </div>
                <div className="flex-1 h-2 rounded-full bg-void-700 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${val}%`,
                      background: era.accent,
                      boxShadow: `0 0 8px ${era.accent}88`,
                    }}
                  />
                </div>
                <div className="w-7 text-right text-[0.65rem] font-mono text-ghost-500">{val}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Closing caption ── */}
      <div className="mt-10 border-t border-vital-500/10 pt-6">
        <p className="display text-sm italic text-vital-300 md:text-base leading-relaxed">
          <T v={{
            en: "\"Every age believed its own information networks were finally the wise ones. Every age was, in some respect, wrong.\"",
            zh: "\"每个时代都相信自己的信息网络终于是有智慧的那一个。在某种意义上，每个时代都错了。\"",
          }} />
        </p>
      </div>
    </div>
  );
}
