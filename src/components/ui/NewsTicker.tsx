"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "DECISION — 12/15 に Gemini Decision 2 が Decisions API で使えるように。出力トークンなしで yes/no の確率を返します",
    "CLI075 — Gemini CLI v0.75.0-preview.0 は、ワークスペースの .env からプロキシや TLS の設定を読まなくなりました",
    "TTS — gemini-3.1-flash-tts-preview は 12/18 に停止します。残り1日、gemini-3.8-flash-tts への移行を",
    "SHELL — CLI のシェルで nvm や rbenv のコマンドが見つからなくなった、という報告が出ています",
    "JSON — 構造化出力は、ほかの API の JSON モードと同じく、型を小さく決めてから広げると崩れにくくなります",
    "CHAT — 長くなったチャットは、要点をまとめて新しいチャットで始め直すと答えが安定します",
  ],
  en: [
    "DECISION — Gemini Decision 2 arrived in the Decisions API on 12/15, returning yes/no probabilities with zero output tokens",
    "CLI075 — Gemini CLI v0.75.0-preview.0 no longer reads proxy and TLS variables from a workspace .env file",
    "TTS — gemini-3.1-flash-tts-preview shuts down on 12/18. 1 day left to move to gemini-3.8-flash-tts",
    "SHELL — Users report nvm and rbenv commands going missing in the CLI's shell tool",
    "JSON — As with other APIs' JSON modes, structured output holds up best when you start with a small schema and grow it",
    "CHAT — When a chat runs long, summarize it and restart in a new chat for steadier answers",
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
