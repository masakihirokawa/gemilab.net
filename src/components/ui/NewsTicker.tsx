"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "CLI 0.71.1 — Gemini CLI は週末の新版なし。安定版 v0.71.1、プレビュー v0.72.0-preview.0 のままです",
    "GENIE 4 — 11/19 に Genie 4 が Interactions API で一般提供になりました（有料枠のみ）",
    "2.5 ROUTE — 明日 12/1 から 2.5 系の呼び出しは新しいモデルへ自動で振り替わります。残り1日です",
    "PRO LIMIT — Google AI Pro で週の上限が想定より早く尽きる、という報告が出ています",
    "PLANS — 無料版と有料版で何が変わるかを確かめたい方が増えています",
    "NPM 12 — npm 12 で Gemini CLI の npm ci が止まる報告があります。導入前に npm の版を確認を",
  ],
  en: [
    "CLI 0.71.1 — No new Gemini CLI release over the weekend. Stable v0.71.1, preview v0.72.0-preview.0",
    "GENIE 4 — Genie 4 became generally available on the Interactions API on 11/19 (paid tier only)",
    "2.5 ROUTE — Starting tomorrow, 12/1, calls to Gemini 2.5 models are rerouted automatically. One day left",
    "PRO LIMIT — Some Google AI Pro users report hitting the weekly limit far sooner than expected",
    "PLANS — More readers want to know what actually changes between the free and paid plans",
    "NPM 12 — npm ci for Gemini CLI fails on npm 12 for some users. Check your npm version first",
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
