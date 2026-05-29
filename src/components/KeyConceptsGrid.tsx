"use client";

import { useState } from "react";
import { T, useLang } from "./lang";
import { KEY_CONCEPTS, KeyConcept } from "./content";

/* ── Inline SVG icons (40×40 viewBox) ──────────────────────────────────────
   Each icon is rendered at size 40×40, stroke/fill in concept.accent color.
   All use thin strokes (1.4–1.8) on a transparent bg.
───────────────────────────────────────────────────────────────────────────── */

function IconIntersubjective({ c }: { c: string }) {
  return (
    <svg viewBox="0 0 40 40" width="40" height="40" fill="none" aria-hidden>
      <circle cx="15" cy="20" r="9" stroke={c} strokeWidth="1.5" opacity="0.9" />
      <circle cx="25" cy="20" r="9" stroke={c} strokeWidth="1.5" opacity="0.9" />
      {/* overlap fill */}
      <path
        d="M20 12.6 A9 9 0 0 1 20 27.4 A9 9 0 0 1 20 12.6"
        fill={c} fillOpacity="0.18"
      />
    </svg>
  );
}

function IconSelfCorrect({ c }: { c: string }) {
  return (
    <svg viewBox="0 0 40 40" width="40" height="40" fill="none" aria-hidden>
      {/* loop arrow */}
      <path
        d="M10 20 A10 10 0 1 1 30 20"
        stroke={c} strokeWidth="1.6" strokeLinecap="round"
      />
      <polyline
        points="26,14 30,20 23,21"
        stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  );
}

function IconNobleLie({ c }: { c: string }) {
  return (
    <svg viewBox="0 0 40 40" width="40" height="40" fill="none" aria-hidden>
      {/* mask shape */}
      <path
        d="M8 14 Q8 28 20 30 Q32 28 32 14 Q28 10 20 10 Q12 10 8 14Z"
        stroke={c} strokeWidth="1.5"
      />
      {/* eye holes */}
      <ellipse cx="15" cy="18" rx="3" ry="2.4" stroke={c} strokeWidth="1.2" />
      <ellipse cx="25" cy="18" rx="3" ry="2.4" stroke={c} strokeWidth="1.2" />
      {/* ribbon */}
      <line x1="8" y1="18" x2="5" y2="20" stroke={c} strokeWidth="1.4" strokeLinecap="round" />
      <line x1="32" y1="18" x2="35" y2="20" stroke={c} strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function IconAlienIntel({ c }: { c: string }) {
  return (
    <svg viewBox="0 0 40 40" width="40" height="40" fill="none" aria-hidden>
      {/* chip outline */}
      <rect x="10" y="10" width="20" height="20" rx="2" stroke={c} strokeWidth="1.5" />
      {/* pins left */}
      <line x1="10" y1="15" x2="6"  y2="15" stroke={c} strokeWidth="1.4" strokeLinecap="round" />
      <line x1="10" y1="20" x2="6"  y2="20" stroke={c} strokeWidth="1.4" strokeLinecap="round" />
      <line x1="10" y1="25" x2="6"  y2="25" stroke={c} strokeWidth="1.4" strokeLinecap="round" />
      {/* pins right */}
      <line x1="30" y1="15" x2="34" y2="15" stroke={c} strokeWidth="1.4" strokeLinecap="round" />
      <line x1="30" y1="20" x2="34" y2="20" stroke={c} strokeWidth="1.4" strokeLinecap="round" />
      <line x1="30" y1="25" x2="34" y2="25" stroke={c} strokeWidth="1.4" strokeLinecap="round" />
      {/* ? inside */}
      <text x="20" y="24" textAnchor="middle" fontSize="11" fontFamily="serif"
            fill={c} fontStyle="italic" opacity="0.9">?</text>
    </svg>
  );
}

function IconSubcutaneous({ c }: { c: string }) {
  return (
    <svg viewBox="0 0 40 40" width="40" height="40" fill="none" aria-hidden>
      {/* eye */}
      <path d="M8 20 Q20 10 32 20 Q20 30 8 20Z" stroke={c} strokeWidth="1.5" />
      <circle cx="20" cy="20" r="4" stroke={c} strokeWidth="1.3" />
      {/* waveform below */}
      <polyline
        points="6,34 10,34 13,28 16,37 19,31 22,37 25,28 28,34 32,34 34,34"
        stroke={c} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"
        opacity="0.8"
      />
    </svg>
  );
}

function IconAlignment({ c }: { c: string }) {
  return (
    <svg viewBox="0 0 40 40" width="40" height="40" fill="none" aria-hidden>
      {/* compass ring */}
      <circle cx="20" cy="20" r="13" stroke={c} strokeWidth="1.4" opacity="0.5" />
      {/* N S E W ticks */}
      <line x1="20" y1="7"  x2="20" y2="10" stroke={c} strokeWidth="1.4" strokeLinecap="round" />
      <line x1="20" y1="30" x2="20" y2="33" stroke={c} strokeWidth="1.4" strokeLinecap="round" />
      <line x1="7"  y1="20" x2="10" y2="20" stroke={c} strokeWidth="1.4" strokeLinecap="round" />
      <line x1="30" y1="20" x2="33" y2="20" stroke={c} strokeWidth="1.4" strokeLinecap="round" />
      {/* Arrow pointing slightly off-target */}
      <line x1="20" y1="20" x2="28" y2="11" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
      {/* Target cross — deliberately offset */}
      <circle cx="33" cy="10" r="3" stroke={c} strokeWidth="1.2" opacity="0.5" />
      <line x1="30" y1="10" x2="36" y2="10" stroke={c} strokeWidth="1" strokeLinecap="round" opacity="0.4" />
      <line x1="33" y1="7"  x2="33" y2="13" stroke={c} strokeWidth="1" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}

function IconExplanation({ c }: { c: string }) {
  return (
    <svg viewBox="0 0 40 40" width="40" height="40" fill="none" aria-hidden>
      {/* magnifying glass */}
      <circle cx="17" cy="17" r="9" stroke={c} strokeWidth="1.5" />
      <line x1="23.5" y1="23.5" x2="33" y2="33" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
      {/* ? inside glass */}
      <text x="17" y="21.5" textAnchor="middle" fontSize="10" fontFamily="serif"
            fill={c} fontStyle="italic" opacity="0.9">?</text>
    </svg>
  );
}

function IconSiliconCurtain({ c }: { c: string }) {
  return (
    <svg viewBox="0 0 40 40" width="40" height="40" fill="none" aria-hidden>
      {/* Globe ellipse */}
      <ellipse cx="20" cy="20" rx="14" ry="14" stroke={c} strokeWidth="1.3" opacity="0.6" />
      {/* Latitude lines */}
      <ellipse cx="20" cy="20" rx="14" ry="6" stroke={c} strokeWidth="0.9" opacity="0.3" />
      {/* Vertical curtain line — bold */}
      <line x1="20" y1="6" x2="20" y2="34" stroke={c} strokeWidth="2.2" strokeLinecap="round" />
      {/* Left dot — west */}
      <circle cx="13" cy="20" r="2" fill={c} opacity="0.65" />
      {/* Right dot — east */}
      <circle cx="27" cy="20" r="2" fill={c} opacity="0.65" />
    </svg>
  );
}

const ICONS: Record<string, (c: string) => React.ReactNode> = {
  intersubjective: (c) => <IconIntersubjective c={c} />,
  "self-correct":  (c) => <IconSelfCorrect   c={c} />,
  "noble-lie":     (c) => <IconNobleLie       c={c} />,
  "alien-intel":   (c) => <IconAlienIntel     c={c} />,
  subcutaneous:    (c) => <IconSubcutaneous   c={c} />,
  alignment:       (c) => <IconAlignment      c={c} />,
  explanation:     (c) => <IconExplanation    c={c} />,
  "silicon-curtain": (c) => <IconSiliconCurtain c={c} />,
};

/* Chapter badge — e.g. "ch4" → "CH. 04" */
function chapterBadge(ch: string) {
  const num = ch.replace(/\D/g, "");
  return `CH. ${num.padStart(2, "0")}`;
}

/* Single concept card */
function ConceptCard({
  concept,
  selected,
  onSelect,
}: {
  concept: KeyConcept;
  selected: boolean;
  onSelect: () => void;
}) {
  const renderIcon = ICONS[concept.key];

  return (
    <button
      onClick={onSelect}
      className="holo rounded-xl p-5 flex flex-col gap-3 text-left w-full h-full
                 relative overflow-hidden transition-transform duration-200
                 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vital-400"
      style={{
        borderLeftWidth: "3px",
        borderLeftColor: concept.accent,
        borderLeftStyle: "solid",
        ...(selected
          ? {
              borderColor: concept.accent,
              boxShadow: `0 0 36px -8px ${concept.accent}60, 0 0 3px ${concept.accent}40`,
              transform: "scale(1.025)",
            }
          : {}),
      }}
      aria-pressed={selected}
    >
      {/* Subtle radial glow when selected */}
      {selected && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 70% 50% at 50% 0%, ${concept.accent}14, transparent 70%)`,
          }}
        />
      )}

      {/* Top row: icon + chapter badge */}
      <div className="flex items-start justify-between gap-2">
        <div className="shrink-0 opacity-90">
          {renderIcon ? renderIcon(concept.accent) : null}
        </div>
        <div className="label-mono text-[0.55rem] opacity-50 pt-1">
          {chapterBadge(concept.chapter)}
        </div>
      </div>

      {/* Concept name */}
      <div
        className="display text-xl leading-tight"
        style={{ color: concept.accent }}
      >
        <T v={concept.name} />
      </div>

      {/* One-liner */}
      <p className="text-sm italic text-ghost-200 leading-snug">
        <T v={concept.oneliner} />
      </p>

      {/* Gloss — visible always */}
      <p className="text-xs text-ghost-400 leading-relaxed">
        <T v={concept.gloss} />
      </p>
    </button>
  );
}

/* ── Main component ────────────────────────────────────────────────────────── */
export default function KeyConceptsGrid() {
  const [selected, setSelected] = useState<string | null>(null);

  function toggle(key: string) {
    setSelected((prev) => (prev === key ? null : key));
  }

  return (
    <section id="concepts" className="space-y-8">
      {/* Section heading */}
      <div className="space-y-2">
        <div className="label-mono text-[0.6rem] opacity-60">
          LOAD-BEARING IDEAS
        </div>
        <h2 className="display text-3xl md:text-4xl vital-text leading-tight">
          <T v={{ en: "Eight Load-Bearing Ideas", zh: "八个承重观念" }} />
        </h2>
        <p className="text-sm text-ghost-300 max-w-2xl leading-relaxed">
          <T
            v={{
              en: "The concepts that underpin everything else in the book. Click any card to highlight it.",
              zh: "支撑本书所有其他论述的观念。点击任意卡片以高亮显示。",
            }}
          />
        </p>
      </div>

      {/* 8-card grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {KEY_CONCEPTS.map((concept) => (
          <ConceptCard
            key={concept.key}
            concept={concept}
            selected={selected === concept.key}
            onSelect={() => toggle(concept.key)}
          />
        ))}
      </div>

      {/* Footer quote */}
      <p
        className="display text-base md:text-lg italic text-center"
        style={{
          color: "#f3d77c",
          textShadow: "0 0 22px rgba(232,196,102,0.35)",
        }}
      >
        <T
          v={{
            en: "“These eight ideas hold up the rest of the book. Read them once; they’ll save you fifty pages each.”",
            zh: "“这八个观念撑起了本书余下的部分。读懂它们一次，每个都为你省下五十页。”",
          }}
        />
      </p>
    </section>
  );
}
