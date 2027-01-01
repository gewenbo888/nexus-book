"use client";

import { ReactNode, useEffect, useState } from "react";
import { LangProvider, LangToggle, T, useLang } from "./lang";
import { BOOK, HERO, TICKER, PROLOGUE, EPILOGUE, PARTS, CHAPTERS, QUOTES, KEY_CONCEPTS, Part, Chapter } from "./content";

import NexusField from "./NexusField";
import InfoViewsTriad from "./InfoViewsTriad";
import NetworkEvolution from "./NetworkEvolution";
import SelfCorrectionMap from "./SelfCorrectionMap";
import AlignmentSim from "./AlignmentSim";
import DemocracyDial from "./DemocracyDial";
import SiliconCurtain from "./SiliconCurtain";
import KeyConceptsGrid from "./KeyConceptsGrid";
import NetworkWisdomRadar from "./NetworkWisdomRadar";
import NetworkRecursion from "./NetworkRecursion";

/* Each Part has its own viz slot below the chapter cluster: */
const PART_VIS: Record<string, ReactNode> = {
  "part-1": <NetworkEvolution />,                       // human networks → 4-era ladder
  "part-2": <AlignmentSim />,                           // the inorganic network → alignment failures
  "part-3": (
    <div className="space-y-12">
      <DemocracyDial />
      <SiliconCurtain />
    </div>
  ),
};

/* ---------------- Header ---------------- */
function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-vital-500/10 bg-void-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8">
        <a href="#top" className="flex items-center gap-2.5 group">
          <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden>
            <defs>
              <linearGradient id="glyph-g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#fae4a3" />
                <stop offset="1" stopColor="#c69a3a" />
              </linearGradient>
              <radialGradient id="glyph-r" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0" stopColor="#fae4a3" stopOpacity="0.55" />
                <stop offset="1" stopColor="#fae4a3" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="32" height="32" rx="8" fill="#070b14" />
            <rect x="0.6" y="0.6" width="30.8" height="30.8" rx="7.6" fill="none" stroke="#e8c466" strokeOpacity="0.32" />
            <circle cx="16" cy="16" r="9" fill="url(#glyph-r)" />
            <line x1="9"  y1="10" x2="16" y2="16" stroke="url(#glyph-g)" strokeWidth={1.4} strokeLinecap="round"/>
            <line x1="23" y1="9"  x2="16" y2="16" stroke="url(#glyph-g)" strokeWidth={1.4} strokeLinecap="round"/>
            <line x1="8"  y1="22" x2="16" y2="16" stroke="url(#glyph-g)" strokeWidth={1.4} strokeLinecap="round"/>
            <line x1="24" y1="23" x2="16" y2="16" stroke="url(#glyph-g)" strokeWidth={1.4} strokeLinecap="round"/>
            <circle cx="9"  cy="10" r={2.2} fill="#f3d77c"/>
            <circle cx="23" cy="9"  r={2.2} fill="#f3d77c"/>
            <circle cx="8"  cy="22" r={2.2} fill="#f3d77c"/>
            <circle cx="24" cy="23" r={2.2} fill="#f3d77c"/>
            <circle cx="16" cy="16" r={3.2} fill="#fae4a3" stroke="#c69a3a" strokeWidth={0.8}/>
          </svg>
          <div className="leading-none">
            <div className="display text-base font-semibold tracking-tight text-ghost-50">Nexus</div>
            <div className="label-mono mt-0.5 text-[0.5rem]">智人之上</div>
          </div>
        </a>

        <nav className="hidden items-center gap-5 text-[0.82rem] text-ghost-300 lg:flex">
          <a href="#prologue" className="transition hover:text-vital-300"><T v={{ en: "Prologue", zh: "序言" }}/></a>
          {PARTS.map((p) => (
            <a key={p.id} href={`#${p.id}`} className="transition hover:text-vital-300">
              <T v={{ en: `Part ${p.num}`, zh: `第${p.num === "I" ? "一" : p.num === "II" ? "二" : "三"}部` }} />
            </a>
          ))}
          <a href="#concepts" className="transition hover:text-vital-300"><T v={{ en: "Concepts", zh: "概念" }}/></a>
          <a href="#wisdom"   className="transition hover:text-vital-300"><T v={{ en: "Model",    zh: "模型" }}/></a>
          <a href="#epilogue" className="transition hover:text-vital-300"><T v={{ en: "Epilogue", zh: "结语" }}/></a>
        </nav>

        <div className="flex items-center gap-3">
          <LangToggle />
          <button onClick={() => setOpen((o) => !o)} className="lg:hidden rounded-md border border-vital-500/20 px-2 py-1 text-ghost-300" aria-label="menu">☰</button>
        </div>
      </div>
      {open && (
        <div className="border-t border-vital-500/10 bg-void-900/95 px-5 py-3 lg:hidden">
          <div className="grid grid-cols-1 gap-2 text-sm text-ghost-300">
            <a href="#prologue" onClick={() => setOpen(false)} className="py-1 hover:text-vital-300"><span className="mono mr-2 text-vital-500/70">00</span><T v={{ en: "Prologue", zh: "序言" }}/></a>
            {CHAPTERS.map((c) => (
              <a key={c.id} href={`#${c.id}`} onClick={() => setOpen(false)} className="py-1 hover:text-vital-300">
                <span className="mono mr-2 text-vital-500/70">{c.num}</span><T v={c.title}/>
              </a>
            ))}
            <a href="#epilogue" onClick={() => setOpen(false)} className="py-1 hover:text-vital-300"><span className="mono mr-2 text-vital-500/70">∞</span><T v={{ en: "Epilogue", zh: "结语" }}/></a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <NexusField />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-32 md:px-10">
        <div className="rise-in">
          <div className="label-mono mb-5 flex items-center gap-3">
            <span className="inline-block h-2 w-2 rounded-full bg-vital-500 beat" />
            <T v={HERO.kicker} /> · A Psyverse Reading
          </div>
          <h1 className="display max-w-4xl text-4xl leading-[1.04] text-ghost-50 sm:text-5xl md:text-6xl lg:text-7xl">
            <T v={HERO.title} />
            <br />
            <span className="vital-text"><T v={HERO.title2} /></span>
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-ghost-200 md:text-lg">
            <T v={HERO.lede} />
          </p>
          <div className="mt-12 flex flex-wrap items-center gap-4">
            <a href="#prologue" className="rounded-full bg-vital-500/15 px-6 py-3 text-sm font-semibold text-vital-300 ring-1 ring-vital-500/40 transition hover:bg-vital-500/25">
              <T v={HERO.scrollHint} /> ↓
            </a>
            <a href="#wisdom" className="text-sm text-ghost-300 underline-offset-4 transition hover:text-vital-300 hover:underline">
              <T v={{ en: "Jump to the Network-Wisdom model", zh: "直达「网络智慧」模型" }} />
            </a>
          </div>
          {/* book card */}
          <div className="mt-14 max-w-md holo rounded-xl p-5 text-sm text-ghost-200">
            <div className="label-mono mb-2"><T v={{ en: "About the book", zh: "关于此书" }}/></div>
            <div className="display text-2xl text-vital-300"><T v={BOOK.title}/></div>
            <div className="text-ghost-300 mt-1 text-[0.95rem]"><T v={BOOK.subtitle}/></div>
            <div className="mt-3 text-ghost-300/90 text-sm">
              <T v={BOOK.author}/> · {BOOK.year} · <T v={BOOK.publisher}/>
              <br/><span className="text-ghost-500"><T v={BOOK.translator}/> · ISBN {BOOK.isbn}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Ticker ---------------- */
function Ticker() {
  const { lang } = useLang();
  const items = [...TICKER, ...TICKER];
  return (
    <div className="relative overflow-hidden border-y border-vital-500/10 bg-void-900/50 py-3">
      <div className="ticker flex w-max gap-8 whitespace-nowrap">
        {items.map((it, i) => (
          <span key={i} className={`mono text-xs tracking-wide text-ghost-300/80 ${lang === "zh" ? "zh" : ""}`}>
            <span className="text-vital-500/70">§</span> {it[lang]}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Front-matter blocks (prologue / epilogue) ---------------- */
function FrontMatter({ block, id, viz }: { block: typeof PROLOGUE; id: string; viz?: ReactNode }) {
  return (
    <section id={id} className="relative scroll-mt-20 border-t border-vital-500/10 px-6 py-24 md:px-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-baseline gap-4">
          <span className="display text-3xl text-vital-500/50">{block.num}</span>
          <div className="h-px flex-1 rule-life opacity-50" />
        </div>
        <h2 className="display mt-5 text-3xl text-ghost-50 md:text-5xl">
          <T v={block.title} />
        </h2>
        <h3 className="mt-2 text-base text-clinical-400 md:text-lg">
          <T v={block.sub} />
        </h3>
        <p className="dropcap mt-7 text-base leading-relaxed text-ghost-200 md:text-lg max-w-3xl">
          <T v={block.body} />
        </p>
        {viz && <div className="mt-12">{viz}</div>}
      </div>
    </section>
  );
}

/* ---------------- Chapter block ---------------- */
function ChapterBlock({ c, accent }: { c: Chapter; accent: string }) {
  return (
    <article id={c.id} className="relative scroll-mt-20 px-6 py-16 md:px-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-baseline gap-4">
          <span className="display text-2xl" style={{ color: `${accent}aa` }}>{c.num}</span>
          <div className="h-px flex-1" style={{ background: `linear-gradient(90deg, ${accent}55, transparent)` }} />
        </div>
        <h3 className="display mt-4 text-2xl text-ghost-50 md:text-4xl">
          <T v={c.title} />
        </h3>
        <h4 className="mt-2 text-sm text-clinical-400 md:text-base italic">
          <T v={c.sub} />
        </h4>
        <p className="mt-6 max-w-3xl text-[0.96rem] leading-relaxed text-ghost-200 md:text-[1.05rem]">
          <T v={c.body} />
        </p>
        <div className="mt-6 max-w-2xl border-l-2 pl-4 italic" style={{ borderColor: accent }}>
          <p className="text-sm font-medium" style={{ color: accent }}><T v={c.keyIdea} /></p>
        </div>
      </div>
    </article>
  );
}

/* ---------------- Part block (with intro + chapters + viz) ---------------- */
function PartBlock({ p, accent }: { p: Part; accent: string }) {
  const chapters = CHAPTERS.filter((c) => c.partId === p.id);
  return (
    <section id={p.id} className="relative scroll-mt-20 border-t border-vital-500/10 px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline gap-4">
          <span className="display text-3xl" style={{ color: `${accent}cc` }}>· {p.num} ·</span>
          <div className="h-px flex-1 rule-life opacity-50" />
        </div>
        <h2 className="display mt-5 text-3xl text-ghost-50 md:text-5xl">
          <T v={p.title} />
        </h2>
        <h3 className="mt-2 text-base md:text-lg" style={{ color: accent }}>
          <T v={p.sub} />
        </h3>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-ghost-200 md:text-lg">
          <T v={p.intro} />
        </p>
      </div>

      <div className="mt-8 divide-y divide-vital-500/5">
        {chapters.map((c) => (
          <ChapterBlock key={c.id} c={c} accent={accent} />
        ))}
      </div>

      {PART_VIS[p.id] && (
        <div className="mx-auto mt-16 max-w-6xl">
          {PART_VIS[p.id]}
        </div>
      )}
    </section>
  );
}

/* ---------------- Quotations scroll ---------------- */
function Quotations() {
  const { lang } = useLang();
  return (
    <section id="quotes" className="relative scroll-mt-20 border-t border-vital-500/10 px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline gap-4">
          <span className="display text-2xl text-vital-500/50">§</span>
          <div className="h-px flex-1 rule-life opacity-50" />
        </div>
        <h2 className="display mt-5 text-3xl text-ghost-50 md:text-5xl">
          <T v={{ en: "Selected Passages", zh: "选段" }} />
        </h2>
        <h3 className="mt-2 text-base text-clinical-400 md:text-lg italic">
          <T v={{ en: "Eight lines worth carrying out of the book.", zh: "八句值得带出书本的话。" }} />
        </h3>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {QUOTES.map((q, i) => (
            <figure key={i} className="holo rounded-xl p-6">
              <blockquote className={`display text-lg leading-snug text-ghost-50 md:text-xl ${lang === "zh" ? "zh" : ""}`}>
                &ldquo;{lang === "zh" ? q.zh : q.en}&rdquo;
              </blockquote>
              <figcaption className="label-mono mt-4 text-vital-500/70"><T v={q.from} /></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Root ---------------- */
function Engine() {
  const { lang } = useLang();
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  // accent per part
  const PART_ACCENTS: Record<string, string> = {
    "part-1": "#e8c466",  // gold — the organic network
    "part-2": "#5ddcff",  // silicon-blue — the inorganic network
    "part-3": "#ff6b8a",  // crimson — the geopolitical edge
  };

  return (
    <main className="relative min-h-screen grid-bg">
      <Header />
      <Hero />
      <Ticker />

      {/* prologue + its viz (Info Views Triad) */}
      <FrontMatter block={PROLOGUE} id="prologue" viz={<InfoViewsTriad />} />

      {/* three parts, each with chapters + viz */}
      {PARTS.map((p) => (
        <PartBlock key={p.id} p={p} accent={PART_ACCENTS[p.id]} />
      ))}

      {/* self-correction mechanisms — sits between parts and concepts */}
      <section className="relative scroll-mt-20 border-t border-vital-500/10 px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <SelfCorrectionMap />
        </div>
      </section>

      {/* eight key concepts */}
      <section id="concepts" className="relative scroll-mt-20 border-t border-vital-500/10 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-baseline gap-4">
            <span className="display text-2xl text-vital-500/50">⊕</span>
            <div className="h-px flex-1 rule-life opacity-50" />
          </div>
          <h2 className="display mt-5 text-3xl text-ghost-50 md:text-5xl">
            <T v={{ en: "Eight Load-Bearing Ideas", zh: "八个承重观念" }} />
          </h2>
          <h3 className="mt-2 text-base text-clinical-400 md:text-lg italic">
            <T v={{ en: "The concepts you have to grasp to read the book at speed.", zh: "要快读此书，必须先把握的概念。" }} />
          </h3>
          <div className="mt-10">
            <KeyConceptsGrid />
          </div>
        </div>
      </section>

      {/* network wisdom radar */}
      <section id="wisdom" className="relative scroll-mt-20 border-t border-vital-500/10 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-baseline gap-4">
            <span className="display text-2xl text-vital-500/50">∑</span>
            <div className="h-px flex-1 rule-life opacity-50" />
          </div>
          <h2 className="display mt-5 text-3xl text-ghost-50 md:text-5xl">
            <T v={{ en: "A Model · Network Wisdom Across Four Ages", zh: "一个模型 · 四个时代里的「网络智慧」" }} />
          </h2>
          <h3 className="mt-2 text-base text-clinical-400 md:text-lg italic">
            <T v={{ en: "Eight axes on which a network either tracks reality — or simply runs.", zh: "网络或追踪实在、或仅仅运转，所依据的八条轴。" }} />
          </h3>
          <p className="mt-7 max-w-3xl text-base leading-relaxed text-ghost-200 md:text-lg">
            <T v={{ en: "Stack Harari's argument into one chart: oral, scriptural, print, and now algorithmic information networks scored across the eight terms wisdom seems actually to require. The shape that emerges is the book's diagnosis. The shape we get to choose is the book's prescription.", zh: "把赫拉利的论证收束为一张图：口头、经文、印刷、以及如今的算法信息网络，沿「智慧似乎真正需要」的八个项目打分。浮现出来的轮廓，是本书的诊断。我们能选择的轮廓，是本书的处方。" }} />
          </p>
          <div className="mt-12">
            <NetworkWisdomRadar />
          </div>
        </div>
      </section>

      {/* quotations */}
      <Quotations />

      {/* the recursive network engine */}
      <section id="recursion" className="relative scroll-mt-20 border-t border-vital-500/10 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-baseline gap-4">
            <span className="display text-2xl text-vital-500/50">∞</span>
            <div className="h-px flex-1 rule-life opacity-50" />
          </div>
          <h2 className="display mt-5 text-3xl text-ghost-50 md:text-5xl">
            <T v={{ en: "The Recursive Network", zh: "递归网络" }} />
          </h2>
          <h3 className="mt-2 text-base text-clinical-400 md:text-lg italic">
            <T v={{ en: "Same principle, every layer — from a signal between two minds to an algorithm that decides for billions", zh: "同一个原理，每一层——从两个心智之间的信号，到为亿万人做决定的算法" }} />
          </h3>
          <div className="mt-12">
            <NetworkRecursion />
          </div>
        </div>
      </section>

      {/* epilogue */}
      <FrontMatter block={EPILOGUE} id="epilogue" />

      <section className="relative border-t border-vital-500/10 px-6 py-28 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <div className="label-mono mb-6"><T v={{ en: "About this reading", zh: "关于这份读本" }} /></div>
          <p className="display text-2xl leading-snug text-ghost-50 md:text-3xl">
            <T v={{ en: "An interpretive companion to Nexus — not a replacement for the book.", zh: "对《智人之上》的一份诠释性陪读——不能替代原书。" }} />
          </p>
          <p className="mt-6 text-base text-ghost-300">
            <T v={{ en: "Every paraphrase is the reader's responsibility; every direct quotation is from the published Chinese edition.", zh: "释义由读者负责；直接引文取自已出版的中文版。" }} />
          </p>
          <div className="mx-auto mt-12 h-px w-40 rule-life" />
          <p className="mt-10 text-sm text-ghost-500">
            <T v={{ en: "Part of the", zh: "属于" }} />{" "}
            <a href="https://psyverse.fun" className="text-vital-400 underline-offset-4 hover:underline">Psyverse</a>{" "}
            <T v={{ en: "portfolio. Buy the book; it is worth carrying.", zh: "作品集。请支持原书——值得长读。" }} />
          </p>
        </div>
      </section>
    
      {/* Sovereign Infrastructure Funnel */}
      <section id="psyverse-sovereign-funnel" className="mx-auto max-w-6xl px-6 py-12">
        <div className="rounded-2xl border border-white/15 bg-white/[0.03] p-6 md:p-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-70 mb-2">
            <T v={{ en: "Sovereign Infrastructure", zh: "主权数字底座" }} />
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold mb-2">
            <T v={{ en: "Stop Losing $400+/mo on 12% Platform Fees", zh: "别再让 12% 平台抽成吞噬你的现金流" }} />
          </h2>
          <p className="text-sm opacity-80 leading-relaxed mb-5">
            <T v={{
              en: "After 29 days testing 131 live tools across 180 runs, we open-sourced all 131 MCP/x402 APIs and bundled 129 self-hosted kits ($59 vs $2,651 — save $2,592) plus the 180k-word Reality Sovereignty Digital OS ($29), so 100% margin stays yours.",
              zh: "经过 29 天 180 轮实测 131 款在线工具，所以我们将 131 个 MCP/x402 接口、129 套自托管源码包（$59 立省 $2,592，单买 $2,651）与 18 万字《现实主权》数字版（¥99 / $29）直接打包交付，利润 100% 归你。"
            }} />
          </p>
          <div className="grid sm:grid-cols-2 gap-3 mb-4">
            <a href="https://psyverse.fun/pay?src=nexus-book&sku=master" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-white/15 bg-white/[0.04] p-4 hover:opacity-90 transition-opacity">
              <div className="font-mono text-[10px] uppercase tracking-wider opacity-70"><T v={{ en: "FLAGSHIP TREATISE · $29 / ¥99", zh: "旗舰著作 · ¥99 / $29" }} /></div>
              <div className="text-sm md:text-base font-semibold mt-1"><T v={{ en: "Reality Sovereignty Digital Edition →", zh: "《现实主权》五卷本数字自贩机 →" }} /></div>
            </a>
            <a href="https://sovereign-ai.psyverse.fun/?src=nexus-book" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-white/15 bg-white/[0.04] p-4 hover:opacity-90 transition-opacity">
              <div className="font-mono text-[10px] uppercase tracking-wider opacity-70"><T v={{ en: "PRODUCTION BUNDLE · $59 VS $2,651", zh: "生产源码合辑 · $59 对比 $2,651" }} /></div>
              <div className="text-sm md:text-base font-semibold mt-1"><T v={{ en: "Sovereign AI Hub (131 Tools · 129 Kits) →", zh: "Sovereign AI Hub（131 工具 · 129 源码包）→" }} /></div>
            </a>
          </div>
          <div className="flex flex-wrap gap-5 font-mono text-xs opacity-75">
            <a href="https://psyverse.fun/pay?src=nexus-book&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4"><T v={{ en: "Unlock 129-Kit ($59) →", zh: "自贩机 129 件套 ($59) →" }} /></a>
            <a href="https://ai-for-money.psyverse.fun/?src=nexus-book" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4"><T v={{ en: "AI for Money Playbooks ↗", zh: "AI 搞钱实战配方库 ↗" }} /></a>
            <a href="https://sovereign-ai.psyverse.fun/?src=nexus-book&tier=starter#bundle-checkout" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">$9 Top-5 Starter Pack →</a>
            <a href="https://psyverse.fun/payment?src=nexus-book" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4"><T v={{ en: "Official Settlement (WeChat · Alipay · USDC · PayPal) ↗", zh: "官方收款通道（微信 · 支付宝 · USDC · PayPal）↗" }} /></a>
          </div>
        </div>
      </section>

      </main>
  );
}

export default function NexusBook() {
  return (
    <LangProvider>
      <Engine />
    </LangProvider>
  );
}
