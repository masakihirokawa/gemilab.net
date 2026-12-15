"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "DECISION — 12/15 に Gemini Decision 2 が Decisions API で使えるように。出力トークンなしで yes/no の確率を返します",
    "LYRIA4 — Lyria 4 が GA になりました。有料枠のみで1リクエスト $0.10、Lyria RealTime は停止済みです",
    "TTS — gemini-3.1-flash-tts-preview は 12/18 に停止します。残り2日、gemini-3.8-flash-tts への移行を",
    "ACP — ACP の接続を閉じても gemini と MCP のプロセスが残る、という報告が Gemini CLI に出ています",
    "SCHEMA — 構造化出力は、responseSchema を小さく始めて1項目ずつ足すと、崩れた場所が分かります",
    "CHAT — 長くなったチャットは、要点をまとめて新しいチャットで始め直すと答えが安定します",
  ],
  en: [
    "DECISION — Gemini Decision 2 arrived in the Decisions API on 12/15, returning yes/no probabilities with zero output tokens",
    "LYRIA4 — Lyria 4 is GA: paid tier only at $0.10 per request. Lyria RealTime has been shut down",
    "TTS — gemini-3.1-flash-tts-preview shuts down on 12/18. 2 days left to move to gemini-3.8-flash-tts",
    "ACP — Gemini CLI users report gemini and MCP processes left running after the ACP pipe closes",
    "SCHEMA — For structured output, start with a small responseSchema and add one field at a time to spot what breaks",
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
