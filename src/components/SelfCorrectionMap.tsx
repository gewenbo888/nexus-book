"use client";

import { useState } from "react";
import { T, useLang } from "./lang";
import { CORRECTING_MECHANISMS, Mechanism } from "./content";

/* ─── Bespoke SVG icons (44×44) ─── */

function ScienceIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 44 44" width={44} height={44} aria-hidden>
      {/* flask body */}
      <path
        d="M17 6 L17 20 L9 36 Q8 38 10 39 L34 39 Q36 38 35 36 L27 20 L27 6 Z"
        fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round"
      />
      <path
        d="M17 27 L9 36 Q8 38 10 39 L34 39 Q36 38 35 36 L27 27 Z"
        fill={color} fillOpacity="0.15"
      />
      {/* bubbles */}
      <circle cx="16" cy="33" r="2" fill={color} fillOpacity="0.6" />
      <circle cx="22" cy="30" r="1.3" fill={color} fillOpacity="0.8" />
      <circle cx="27" cy="34" r="1.5" fill={color} fillOpacity="0.5" />
      {/* stopper / neck bar */}
      <line x1="14" y1="8" x2="30" y2="8" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function CourtIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 44 44" width={44} height={44} aria-hidden>
      {/* beam */}
      <line x1="8" y1="18" x2="36" y2="18" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      {/* fulcrum post */}
      <line x1="22" y1="18" x2="22" y2="36" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <line x1="14" y1="36" x2="30" y2="36" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      {/* left pan */}
      <path d="M8 18 Q11 26 14 26 Q17 26 20 18" fill="none" stroke={color} strokeWidth="1.3" />
      <ellipse cx="14" cy="27" rx="6" ry="2" fill={color} fillOpacity="0.25" stroke={color} strokeWidth="1" />
      {/* right pan */}
      <path d="M24 18 Q27 26 30 26 Q33 26 36 18" fill="none" stroke={color} strokeWidth="1.3" />
      <ellipse cx="30" cy="27" rx="6" ry="2" fill={color} fillOpacity="0.25" stroke={color} strokeWidth="1" />
      {/* top knob */}
      <circle cx="22" cy="15" r="3" fill={color} fillOpacity="0.7" />
    </svg>
  );
}

function PressIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 44 44" width={44} height={44} aria-hidden>
      {/* newspaper fold */}
      <rect x="7" y="9" width="30" height="28" rx="2" fill="none" stroke={color} strokeWidth="1.5" />
      <rect x="7" y="9" width="30" height="28" rx="2" fill={color} fillOpacity="0.07" />
      {/* fold crease */}
      <line x1="22" y1="9" x2="22" y2="37" stroke={color} strokeWidth="0.8" strokeOpacity="0.4" />
      {/* headline bar */}
      <rect x="10" y="13" width="24" height="4" rx="1" fill={color} fillOpacity="0.5" />
      {/* body lines */}
      <line x1="10" y1="22" x2="19" y2="22" stroke={color} strokeWidth="1" strokeOpacity="0.55" />
      <line x1="10" y1="25" x2="19" y2="25" stroke={color} strokeWidth="1" strokeOpacity="0.55" />
      <line x1="10" y1="28" x2="19" y2="28" stroke={color} strokeWidth="1" strokeOpacity="0.55" />
      <line x1="10" y1="31" x2="16" y2="31" stroke={color} strokeWidth="1" strokeOpacity="0.55" />
      {/* image box */}
      <rect x="23" y="21" width="11" height="11" rx="1" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="0.9" />
      <line x1="23" y1="21" x2="34" y2="32" stroke={color} strokeWidth="0.7" strokeOpacity="0.4" />
    </svg>
  );
}

function ElectionIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 44 44" width={44} height={44} aria-hidden>
      {/* ballot box */}
      <rect x="9" y="22" width="26" height="17" rx="2" fill="none" stroke={color} strokeWidth="1.5" />
      <rect x="9" y="22" width="26" height="17" rx="2" fill={color} fillOpacity="0.08" />
      {/* slot on top */}
      <rect x="18" y="20" width="8" height="3" rx="1" fill="none" stroke={color} strokeWidth="1.3" />
      {/* ballot being inserted */}
      <rect x="20" y="12" width="4" height="10" rx="0.8" fill={color} fillOpacity="0.55" stroke={color} strokeWidth="0.8" />
      {/* checkmark on ballot */}
      <polyline points="21,15 22.2,16.5 24,14" fill="none" stroke="#070b14" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
      {/* people silhouettes */}
      <circle cx="16" cy="30" r="2.2" fill={color} fillOpacity="0.5" />
      <circle cx="22" cy="30" r="2.2" fill={color} fillOpacity="0.7" />
      <circle cx="28" cy="30" r="2.2" fill={color} fillOpacity="0.5" />
    </svg>
  );
}

function ReligionIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 44 44" width={44} height={44} aria-hidden>
      {/* open book */}
      <path d="M8 12 Q22 10 22 38 Q22 10 36 12 L36 38 Q22 36 22 38 Q22 36 8 38 Z"
        fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M8 12 Q22 10 22 38 L8 38 Z" fill={color} fillOpacity="0.1" />
      <path d="M22 10 Q36 12 36 38 L22 38 Z" fill={color} fillOpacity="0.07" />
      {/* spine */}
      <line x1="22" y1="10" x2="22" y2="38" stroke={color} strokeWidth="0.9" strokeOpacity="0.6" />
      {/* bookmark ribbon */}
      <path d="M30 8 L30 20 L27 17 L24 20 L24 8 Z" fill={color} fillOpacity="0.7" stroke={color} strokeWidth="0.8" />
      {/* text lines left page */}
      <line x1="11" y1="20" x2="19" y2="20" stroke={color} strokeWidth="0.9" strokeOpacity="0.5" />
      <line x1="11" y1="24" x2="19" y2="24" stroke={color} strokeWidth="0.9" strokeOpacity="0.5" />
      <line x1="11" y1="28" x2="16" y2="28" stroke={color} strokeWidth="0.9" strokeOpacity="0.5" />
    </svg>
  );
}

function OpenSourceIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 44 44" width={44} height={44} aria-hidden>
      {/* main branch (trunk) */}
      <line x1="22" y1="8" x2="22" y2="36" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      {/* fork branches */}
      <path d="M22 20 Q14 20 14 30" fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M22 20 Q30 20 30 30" fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
      {/* merge back */}
      <path d="M14 30 Q14 38 22 38" fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.6" />
      <path d="M30 30 Q30 38 22 38" fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.6" />
      {/* commit nodes */}
      <circle cx="22" cy="8"  r="3" fill={color} />
      <circle cx="22" cy="20" r="3" fill={color} />
      <circle cx="14" cy="30" r="2.5" fill={color} fillOpacity="0.8" />
      <circle cx="30" cy="30" r="2.5" fill={color} fillOpacity="0.8" />
      <circle cx="22" cy="36" r="3" fill={color} />
    </svg>
  );
}

function MechIcon({ mechKey, color }: { mechKey: string; color: string }) {
  switch (mechKey) {
    case "science":     return <ScienceIcon color={color} />;
    case "court":       return <CourtIcon color={color} />;
    case "press":       return <PressIcon color={color} />;
    case "election":    return <ElectionIcon color={color} />;
    case "religion":    return <ReligionIcon color={color} />;
    case "open-source": return <OpenSourceIcon color={color} />;
    default:            return null;
  }
}

/* ─── Strength bar labels ─── */
const STRENGTH_LABEL = { en: "Strength", zh: "强度" };
const VULNERABILITY_LABEL = { en: "Vulnerability:", zh: "脆弱性：" };
const HOW_LABEL = { en: "How:", zh: "原理：" };

export default function SelfCorrectionMap() {
  const [selected, setSelected] = useState<string | null>(null);
  const { lang } = useLang();

  return (
    <div className="holo rounded-2xl p-6 md:p-8">
      {/* ── Heading ── */}
      <div className="mb-1">
        <div className="label-mono mb-3 text-vital-400">
          <T v={{ en: "Self-Correction · Synthesis", zh: "自我修正 · 综合" }} />
        </div>
        <h2 className="display text-2xl text-ghost-50 md:text-3xl lg:text-4xl">
          <T v={{ en: "Six Ways a Network Changes Its Mind", zh: "网络改变心意的六种方式" }} />
        </h2>
        <p className="mt-2 text-sm text-ghost-300 md:text-base italic">
          <T v={{ en: "Harari's most generous claim: a few mechanisms have actually worked.", zh: "赫拉利最慷慨的论断：有几种机制其实管用。" }} />
        </p>
      </div>

      {/* ── Intro quote ── */}
      <blockquote className="mt-7 border-l-2 border-vital-500/40 pl-4">
        <p className="display text-sm italic text-vital-300 md:text-base leading-relaxed">
          <T v={{
            en: "\"What separates wise networks from foolish ones is not the size of their archives. It is their willingness to admit they were wrong.\"",
            zh: "\"把聪明的网络与愚蠢的网络分开的，不是档案的大小。是它承认自己错了的意愿。\"",
          }} />
        </p>
      </blockquote>

      {/* ── Six-card grid ── */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CORRECTING_MECHANISMS.map((mech: Mechanism) => {
          const isSelected = selected === mech.key;
          return (
            <button
              key={mech.key}
              onClick={() => setSelected(isSelected ? null : mech.key)}
              className="group relative rounded-xl border p-5 text-left transition-all duration-200 focus:outline-none"
              style={{
                borderColor: isSelected ? mech.accent : `${mech.accent}35`,
                background: isSelected
                  ? `linear-gradient(155deg, ${mech.accent}14, rgba(7,11,20,0.88))`
                  : "linear-gradient(155deg, rgba(28,37,66,0.45), rgba(7,11,20,0.75))",
                boxShadow: isSelected
                  ? `0 0 32px -8px ${mech.accent}70, inset 0 1px 0 ${mech.accent}20`
                  : `inset 0 1px 0 rgba(243,215,124,0.05)`,
              }}
              aria-pressed={isSelected}
            >
              {/* icon */}
              <div className="mb-3">
                <MechIcon mechKey={mech.key} color={mech.accent} />
              </div>

              {/* name */}
              <div
                className="display text-lg font-semibold md:text-xl"
                style={{ color: mech.accent }}
              >
                <T v={mech.name} />
              </div>

              {/* how */}
              <div className="mt-3">
                <span className="label-mono text-[0.58rem]" style={{ color: `${mech.accent}99` }}>
                  {HOW_LABEL[lang]}
                </span>
                <p className="mt-1 text-xs leading-relaxed text-ghost-200">
                  <T v={mech.how} />
                </p>
              </div>

              {/* strength bar */}
              <div className="mt-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[0.62rem] font-mono uppercase tracking-widest text-ghost-500">
                    {STRENGTH_LABEL[lang]}
                  </span>
                  <span
                    className="text-[0.62rem] font-mono font-semibold"
                    style={{ color: mech.accent }}
                  >
                    {mech.strength}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-void-700 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${mech.strength}%`,
                      background: `linear-gradient(90deg, ${mech.accent}cc, ${mech.accent})`,
                      boxShadow: `0 0 6px ${mech.accent}88`,
                    }}
                  />
                </div>
              </div>

              {/* vulnerability */}
              <div className="mt-3">
                <span className="text-[0.65rem] text-pulse-400 italic">
                  {VULNERABILITY_LABEL[lang]}
                </span>
                <span className="ml-1 text-[0.68rem] italic text-pulse-300">
                  <T v={mech.vulnerability} />
                </span>
              </div>

              {/* selected indicator dot */}
              {isSelected && (
                <span
                  className="absolute right-3 top-3 h-2 w-2 rounded-full"
                  style={{ background: mech.accent, boxShadow: `0 0 6px ${mech.accent}` }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* ── Footer ── */}
      <div className="mt-10 border-t border-vital-500/10 pt-6">
        <p className="display text-sm italic text-vital-300 md:text-base leading-relaxed">
          <T v={{
            en: "\"All six are under stress. The book's quiet hope is that we still get to choose which we strengthen.\"",
            zh: "\"这六种都正承压。本书安静的希望是：我们仍能选择要加强哪一种。\"",
          }} />
        </p>
      </div>
    </div>
  );
}
