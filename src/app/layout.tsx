import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

const TITLE_EN =
  "Nexus · A Reading of Yuval Noah Harari's Brief History of Information Networks";
const TITLE_ZH = "智人之上 · 尤瓦尔·赫拉利《信息网络简史》读本";
const DESC =
  "A bilingual scholarly atlas of Yuval Noah Harari's Nexus (2024) — a careful, chapter-by-chapter reading of his argument that information is not truth but the connective tissue of networks, that the computer is the first non-organic member of those networks, and that the twenty-first century's defining question is whether organic minds can build self-correcting mechanisms fast enough for the algorithmic age. Three parts · eleven chapters · prologue and epilogue · eight load-bearing ideas · the alignment problem · the silicon curtain · selected quotations.";

export const metadata: Metadata = {
  metadataBase: new URL("https://nexus-book.psyverse.fun"),
  title: `${TITLE_EN} | ${TITLE_ZH}`,
  description: DESC,
  keywords: [
    "Nexus", "Yuval Noah Harari", "Sapiens", "Homo Deus", "information networks",
    "history of information", "intersubjective reality", "self-correcting mechanism",
    "the naive view of information", "populist view of information", "bureaucracy",
    "alien intelligence", "alignment problem", "subcutaneous surveillance",
    "social credit", "algorithmic democracy", "the dictator's dilemma",
    "silicon curtain", "data colonialism", "right to an explanation",
    "free press", "peer review", "the noble lie",
    "智人之上", "尤瓦尔·赫拉利", "信息网络", "存在于主体间的现实",
    "自我修正机制", "天真的信息观", "民粹的信息观", "官僚体系",
    "异类智能", "对齐问题", "皮下监控", "社会信用",
    "算法民主", "独裁者的困境", "硅幕", "数据殖民主义",
    "得到解释的权利", "自由媒体", "同行评审", "高贵的谎言",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/", "x-default": "/" } },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Nexus · 智人之上 — A Reading of Harari's Brief History of Information Networks" }],
    title: TITLE_EN,
    description:
      "A bilingual scholarly reading of Harari's Nexus — three parts, eleven chapters, the alignment problem, the silicon curtain, and the question of whether organic networks can self-correct in time.",
    url: "https://nexus-book.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: TITLE_EN,
    description: "Information is not truth. It is whatever holds a network together. A bilingual atlas of Harari's Nexus.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#070b14" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Manrope:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400;500&family=Noto+Serif+SC:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: TITLE_EN,
              alternateName: TITLE_ZH,
              description: DESC,
              url: "https://nexus-book.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
              publisher: { "@type": "Organization", name: "Psyverse", url: "https://psyverse.fun/" },
              about: {
                "@type": "Book",
                name: "Nexus: A Brief History of Information Networks from the Stone Age to AI",
                alternateName: "智人之上",
                author: { "@type": "Person", name: "Yuval Noah Harari" },
                inLanguage: ["en", "zh-CN"],
                datePublished: "2024",
                isbn: "9787521768527",
              },
            }),
          }}
        />
      </head>
      <body className="bg-void-950 text-ghost-100 antialiased">
        {children}
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
