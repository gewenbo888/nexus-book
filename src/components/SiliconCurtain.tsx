"use client";

import { T, useLang } from "./lang";
import { CURTAIN_AXES } from "./content";

/* ─────────────────────────────────────────────
   Animated pulsing curtain bar (CSS keyframe
   via inline <style> — no external animation
   library needed).
───────────────────────────────────────────── */
function CurtainBar() {
  return (
    <>
      <style>{`
        @keyframes curtainPulse {
          0%   { opacity: 0.18; box-shadow: 0 0 4px #ff6b8a44; }
          30%  { opacity: 0.85; box-shadow: 0 0 16px #ff6b8acc, 0 0 32px #ff6b8a55; }
          60%  { opacity: 0.25; box-shadow: 0 0 6px #ff6b8a33; }
          100% { opacity: 0.18; box-shadow: 0 0 4px #ff6b8a44; }
        }
        .curtain-bar {
          animation: curtainPulse 4s ease-in-out infinite;
        }
        @keyframes curtainDrop {
          0%   { top: -12px; opacity: 0.9; }
          100% { top: calc(100% + 12px); opacity: 0.2; }
        }
        .curtain-drop {
          animation: curtainDrop 4s ease-in infinite;
        }
      `}</style>

      {/* The bar itself */}
      <div
        className="curtain-bar absolute inset-y-0 left-1/2 -translate-x-1/2 w-[3px] rounded-full pointer-events-none z-10"
        style={{ background: "linear-gradient(180deg, #ff6b8a00 0%, #ff6b8a 20%, #d83a55 50%, #ff6b8a 80%, #ff6b8a00 100%)" }}
        aria-hidden="true"
      />

      {/* Travelling drop bead */}
      <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[3px] overflow-hidden pointer-events-none z-10" aria-hidden="true">
        <div
          className="curtain-drop absolute left-0 right-0 h-6 rounded-full"
          style={{ background: "radial-gradient(ellipse at 50% 50%, #ff6b8a 0%, #d83a5588 60%, transparent 100%)" }}
        />
      </div>
    </>
  );
}

/* ─────────────────────────────────────────────
   Single axis row
───────────────────────────────────────────── */
function AxisRow({ axis, isFirst }: { axis: typeof CURTAIN_AXES[number]; isFirst: boolean }) {
  const { lang } = useLang();

  return (
    <div className="relative grid grid-cols-[1fr_3px_1fr] gap-0 items-start py-4" style={{ borderTop: isFirst ? "none" : "1px solid rgba(232,196,102,0.07)" }}>
      {/* West cell */}
      <div className="pr-5 md:pr-8 text-right flex flex-col items-end">
        <p className="text-[0.88rem] md:text-[0.92rem] text-ghost-200 leading-relaxed">
          {axis.west[lang]}
        </p>
      </div>

      {/* Spacer for curtain bar column */}
      <div className="shrink-0" />

      {/* East cell */}
      <div className="pl-5 md:pl-8 text-left flex flex-col items-start">
        <p className="text-[0.88rem] md:text-[0.92rem] text-ghost-200 leading-relaxed">
          {axis.east[lang]}
        </p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Axis label strip (axis name, centered above
   the curtain bar)
───────────────────────────────────────────── */
function AxisLabel({ axis }: { axis: typeof CURTAIN_AXES[number] }) {
  return (
    <div className="flex items-center justify-center gap-3 py-2 mt-1">
      {/* left rule */}
      <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, transparent, ${axis.accent}44)` }} />
      {/* label */}
      <span
        className="label-mono shrink-0 px-2"
        style={{ color: axis.accent }}
      >
        <T v={axis.name} />
      </span>
      {/* right rule */}
      <div className="flex-1 h-px" style={{ background: `linear-gradient(270deg, transparent, ${axis.accent}44)` }} />
    </div>
  );
}

/* ─────────────────────────────────────────────
   Main component
───────────────────────────────────────────── */
export default function SiliconCurtain() {
  return (
    <div className="holo rounded-2xl p-6 md:p-8 grid-bg">

      {/* ── Heading ── */}
      <div className="mb-6">
        <div className="label-mono mb-2" style={{ color: "#ff89a4" }}>Part III · Ch. 11</div>
        <h2 className="display text-2xl md:text-3xl vital-text leading-tight mb-2">
          <T v={{ en: "The Silicon Curtain", zh: "硅幕" }} />
        </h2>
        <p className="text-[0.9rem] text-ghost-300 leading-relaxed max-w-2xl">
          <T v={{ en: "Two algorithmic empires, drifting apart along five axes.", zh: "两个算法帝国，沿五条轴渐行渐远。" }} />
        </p>
      </div>

      {/* ── Stack column headers ── */}
      <div className="grid grid-cols-[1fr_3px_1fr] items-center mb-2">
        {/* West header */}
        <div className="text-right pr-5 md:pr-8">
          <span className="label-mono" style={{ color: "#5ddcff" }}>
            <T v={{ en: "Western Stack", zh: "西方栈" }} />
          </span>
        </div>
        {/* Center spacer */}
        <div />
        {/* East header */}
        <div className="text-left pl-5 md:pl-8">
          <span className="label-mono" style={{ color: "#ff89a4" }}>
            <T v={{ en: "Eastern Stack", zh: "东方栈" }} />
          </span>
        </div>
      </div>

      {/* ── Five-axis panel ── */}
      <div className="relative">
        {/* Animated curtain bar */}
        <CurtainBar />

        {/* Axis rows */}
        {CURTAIN_AXES.map((axis, i) => (
          <div key={axis.key}>
            <AxisLabel axis={axis} />
            <AxisRow axis={axis} isFirst={i === 0} />
          </div>
        ))}
      </div>

      {/* ── Closing summary bar ── */}
      <div className="mt-8 pt-5 border-t" style={{ borderColor: "rgba(232,196,102,0.1)" }}>
        <p className="italic text-[0.93rem] leading-relaxed text-center max-w-3xl mx-auto"
           style={{ color: "#f3d77c", textShadow: "0 0 18px rgba(232,196,102,0.2)" }}>
          <T v={{
            en: "\"Globalization could end not in war but in a kind of voluntary cocooning — two civilizations sharing a planet, no longer a public.\"",
            zh: "\"全球化或许并不以战争收场，而以一种自愿的「结茧」收场——两种文明共享一颗行星，却不再共享一座公共领域。\"",
          }} />
        </p>
      </div>
    </div>
  );
}
