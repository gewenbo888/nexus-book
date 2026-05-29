"use client";

import { useState } from "react";
import { T, useLang } from "./lang";
import { GOV_AXES } from "./content";

/* ── Types ─────────────────────────────────────────────────────────────────── */
type GovType = "dem" | "tot";
type Mode    = "human" | "algo";

interface Cell { gov: GovType; mode: Mode }

/* ── Palette helpers ────────────────────────────────────────────────────────── */
const GOV_ACCENT: Record<GovType, string> = {
  dem: "#34dba8",   // bio-jade — democracy
  tot: "#d83a55",   // pulse-crimson — totalitarian
};

const MODE_ACCENT: Record<Mode, string> = {
  human: "#e8c466", // vital-amber
  algo:  "#5ddcff", // clinical-blue
};

/* ── Interpretations (4 cells) ──────────────────────────────────────────────── */
const INTERP: Record<`${GovType}_${Mode}`, { en: string; zh: string }> = {
  dem_human: {
    en:  "What 20th-century mass democracy was. Slow, plural, self-correcting, vulnerable to information monopolies.",
    zh:  "这是 20 世纪大众民主的模样。缓慢、多元、能自我修正，也容易受制于信息垄断。",
  },
  dem_algo: {
    en:  "Where we are. Fast, surveilled, deliberation outpaced — the book's central anxiety.",
    zh:  "这是我们身处之地。快速、被监控、审议被超越——本书的核心忧虑。",
  },
  tot_human: {
    en:  "20th-century totalitarianism. Limited by the paradox of trusting the secret police.",
    zh:  "20 世纪的极权制度。受制于「信任秘密警察」这一悖论。",
  },
  tot_algo: {
    en:  "Algorithmic totalitarianism — solves the dictator's old paradox by hiding it inside a system the dictator cannot read.",
    zh:  "算法极权主义——把独裁者昔日的悖论藏入一个他自己无法阅读的系统，看似解决，实则转移。",
  },
};

const CELL_LABEL: Record<`${GovType}_${Mode}`, { en: string; zh: string }> = {
  dem_human:  { en: "Democratic · Human",         zh: "民主 · 人类" },
  dem_algo:   { en: "Democratic · Algorithmic",   zh: "民主 · 算法" },
  tot_human:  { en: "Totalitarian · Human",       zh: "极权 · 人类" },
  tot_algo:   { en: "Totalitarian · Algorithmic", zh: "极权 · 算法" },
};

/* ── Matrix cell ────────────────────────────────────────────────────────────── */
function MatrixCell({
  gov, mode, active, onClick,
}: {
  gov: GovType; mode: Mode; active: boolean; onClick: () => void;
}) {
  const accent = GOV_ACCENT[gov];
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className="rounded-lg px-3 py-2 text-[0.7rem] font-mono transition-all duration-300 border text-left leading-tight"
      style={{
        borderColor: active ? accent : "rgba(255,255,255,0.08)",
        background: active
          ? `linear-gradient(135deg, ${accent}22, ${accent}0a)`
          : "rgba(255,255,255,0.03)",
        color: active ? accent : "rgba(255,255,255,0.38)",
        boxShadow: active ? `0 0 16px -4px ${accent}55` : "none",
      }}
    >
      {mode === "human" ? (gov === "dem" ? "Democracy · Human" : "Totalitarian · Human")
                        : (gov === "dem" ? "Democracy · Algo" : "Totalitarian · Algo")}
    </button>
  );
}

/* ── Tooltip ────────────────────────────────────────────────────────────────── */
function Tooltip({ text }: { text: string }) {
  return (
    <div
      role="tooltip"
      className="absolute z-20 left-0 top-full mt-1.5 rounded-lg px-3 py-2 text-xs leading-snug max-w-xs pointer-events-none"
      style={{
        background: "#0d1220",
        border: "1px solid rgba(255,255,255,0.12)",
        color: "rgba(255,255,255,0.75)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.55)",
      }}
    >
      {text}
    </div>
  );
}

/* ── Bar row ────────────────────────────────────────────────────────────────── */
function BarRow({
  label, gloss, value, accent,
}: {
  label: React.ReactNode;
  gloss: string;
  value: number;
  accent: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="flex items-center gap-3 group">
      {/* Label + tooltip trigger */}
      <div className="relative w-36 shrink-0 flex items-center gap-1.5">
        <span className="text-xs text-ghost-200 leading-tight truncate">{label}</span>
        <button
          onMouseEnter={() => setShow(true)}
          onMouseLeave={() => setShow(false)}
          onFocus={() => setShow(true)}
          onBlur={() => setShow(false)}
          aria-label="axis description"
          className="shrink-0 rounded-full w-3.5 h-3.5 text-[0.55rem] flex items-center justify-center leading-none"
          style={{ border: "1px solid rgba(255,255,255,0.22)", color: "rgba(255,255,255,0.4)" }}
        >
          i
        </button>
        {show && <Tooltip text={gloss} />}
      </div>
      {/* Bar track */}
      <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
        <div
          className="h-full rounded-full"
          style={{
            width: `${value}%`,
            background: `linear-gradient(90deg, ${accent}bb, ${accent})`,
            transition: "width 500ms cubic-bezier(0.4,0,0.2,1)",
          }}
        />
      </div>
      {/* Value */}
      <span className="label-mono text-[0.65rem] w-6 text-right shrink-0" style={{ color: accent }}>
        {value}
      </span>
    </div>
  );
}

/* ── Main export ────────────────────────────────────────────────────────────── */
export default function DemocracyDial() {
  const { lang } = useLang();
  const [sel, setSel] = useState<Cell>({ gov: "dem", mode: "algo" }); // book's central worry

  const accent    = GOV_ACCENT[sel.gov];
  const cellKey   = `${sel.gov}_${sel.mode}` as `${GovType}_${Mode}`;
  const interp    = INTERP[cellKey];
  const cellLabel = CELL_LABEL[cellKey];

  /* Pick value from selected cell */
  function axisValue(ax: (typeof GOV_AXES)[0]): number {
    if (sel.gov === "dem"  && sel.mode === "human") return ax.democraticHuman;
    if (sel.gov === "dem"  && sel.mode === "algo")  return ax.democraticAlgo;
    if (sel.gov === "tot"  && sel.mode === "human") return ax.totalitarianHuman;
    return ax.totalitarianAlgo;
  }

  const GOVS:  { k: GovType; en: string; zh: string }[] = [
    { k: "dem", en: "Democracy / 民主",   zh: "民主" },
    { k: "tot", en: "Totalitarian / 极权", zh: "极权" },
  ];
  const MODES: { k: Mode; en: string; zh: string }[] = [
    { k: "human", en: "Human / 人类",          zh: "人类" },
    { k: "algo",  en: "Algorithmic / 算法",    zh: "算法" },
  ];

  return (
    <section className="holo rounded-2xl p-6 md:p-8 space-y-7">

      {/* ── Heading ── */}
      <div className="space-y-2">
        <div className="label-mono text-[0.58rem] opacity-55">PART III · GOVERNANCE</div>
        <h2 className="display text-2xl md:text-3xl leading-tight" style={{ color: "#e8c466" }}>
          <T v={{
            en: "Democracy & Totalitarianism · Under Human and Algorithmic Networks",
            zh: "民主与极权 · 在人类网络与算法网络之下",
          }} />
        </h2>
        <p className="text-sm text-ghost-300 max-w-2xl leading-relaxed">
          <T v={{
            en: "The architecture, not the ideology, decides what kind of governance becomes possible.",
            zh: "决定哪种治理可能的，是架构，而非意识形态。",
          }} />
        </p>
      </div>

      {/* ── 2×2 Matrix toggle ── */}
      <div className="flex flex-col items-center gap-3">
        {/* Col headers */}
        <div className="flex w-full max-w-sm">
          <div className="w-28 shrink-0" />
          {MODES.map((m) => (
            <div key={m.k} className="flex-1 text-center label-mono text-[0.6rem]"
                 style={{ color: MODE_ACCENT[m.k] }}>
              {lang === "zh" ? m.zh : m.en.split(" / ")[0]}
            </div>
          ))}
        </div>

        {/* Rows */}
        {GOVS.map((g) => (
          <div key={g.k} className="flex w-full max-w-sm items-center gap-2">
            {/* Row label */}
            <div
              className="w-28 shrink-0 text-[0.65rem] font-mono text-right pr-2 leading-tight"
              style={{ color: GOV_ACCENT[g.k] }}
            >
              {lang === "zh" ? g.zh : g.en.split(" / ")[0]}
            </div>
            {/* Cells */}
            {MODES.map((m) => (
              <div key={m.k} className="flex-1">
                <MatrixCell
                  gov={g.k}
                  mode={m.k}
                  active={sel.gov === g.k && sel.mode === m.k}
                  onClick={() => setSel({ gov: g.k, mode: m.k })}
                />
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* ── Bar chart ── */}
      <div className="space-y-3">
        <div className="label-mono text-[0.58rem] opacity-50">
          {lang === "zh" ? `当前选择：${cellLabel.zh}` : `CURRENTLY VIEWING: ${cellLabel.en.toUpperCase()}`}
        </div>
        {GOV_AXES.map((ax) => (
          <BarRow
            key={ax.key}
            label={<T v={ax.name} />}
            gloss={ax.gloss[lang]}
            value={axisValue(ax)}
            accent={accent}
          />
        ))}
      </div>

      {/* ── Interpretation panel ── */}
      <div
        className="rounded-xl px-5 py-4 space-y-2"
        style={{
          background: `linear-gradient(135deg, ${accent}0d, transparent)`,
          border: `1px solid ${accent}30`,
        }}
      >
        <div className="label-mono text-[0.58rem]" style={{ color: accent }}>
          {lang === "zh" ? cellLabel.zh : cellLabel.en.toUpperCase()}
        </div>
        <p className="text-sm text-ghost-200 leading-relaxed">
          {interp[lang]}
        </p>
      </div>

      {/* ── Closing quote ── */}
      <p
        className="display text-sm md:text-base italic text-center leading-relaxed"
        style={{ color: "#f3d77c", textShadow: "0 0 20px rgba(232,196,102,0.30)" }}
      >
        <T v={{
          en: "\"An algorithmic dictator does not solve the dictator's dilemma. It moves it somewhere the dictator cannot read.\"",
          zh: "\"算法独裁不会解决独裁者的困境。它只是把困境移到了一个独裁者无法阅读的地方。\"",
        }} />
      </p>
    </section>
  );
}
