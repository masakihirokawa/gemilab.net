"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "2.5 ROUTE — 本日 12/1 から、gemini-2.5-pro と 2.5-flash の呼び出しは新しいモデルへ自動で振り替わります",
    "CLI 0.71.1 — Gemini CLI の安定版は v0.71.1。11/30 に 0.73 系の nightly が出ています",
    "INTRO END — 3.8・3.7・3.6 Flash の導入価格は 12/31 で終了します。残り30日です",
    "VERTEX — Gemini CLI を Vertex AI の認証でも使いたい、という声が出ています",
    "NEON — 11/18 に Gemini 4 Neon が一般提供になりました（有料枠のみ）",
    "IMAGE TEXT — 画像の中に書かれた文字で答えが変わることがある、という検証が出ています",
  ],
  en: [
    "2.5 ROUTE — From today, 12/1, calls to gemini-2.5-pro and 2.5-flash are rerouted to newer models automatically",
    "CLI 0.71.1 — Gemini CLI stable is still v0.71.1, with a 0.73 nightly published on 11/30",
    "INTRO END — Introductory pricing for 3.8, 3.7 and 3.6 Flash ends on 12/31. 30 days left",
    "VERTEX — Developers are asking how to run Gemini CLI with Vertex AI credentials",
    "NEON — Gemini 4 Neon became generally available on 11/18 (paid tier only)",
    "IMAGE TEXT — A new test shows text inside an image can sway Gemini's answer",
  ]
};

export function NewsTicker() {
  const locale = useLocale();
  const items = NEWS_ITEMS[locale] || NEWS_ITEMS.en;
  const doubled = [...items, ...items];

  return (
    <div
      style={{
        position: "fixed",
        top: 64,
        left: 0,
        width: "100%",
        zIndex: 99,
        height: 35,
        background: "color-mix(in srgb, var(--accent-coral) 4%, var(--bg-primary))", // 2026-10-09: 不透明に（固定バーの下を流れる本文が透けて重なっていた）
        borderBottom: "1px solid var(--border-subtle)",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        paddingTop: 2,
      }}
    >
      <div
        className="animate-ticker"
        style={{
          display: "flex",
          gap: 60,
          whiteSpace: "nowrap",
        }}
      >
        {doubled.map((text, i) => (
          <span
            key={i}
            style={{
              fontSize: 11,
              color: "var(--text-muted)",
              fontFamily: "var(--font-dm-mono), 'DM Mono', monospace",
              letterSpacing: "0.03em",
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span style={{ color: "var(--accent-coral)", fontSize: 8 }}>●</span>
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
