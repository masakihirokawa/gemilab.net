"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "CACHE — 12/4 から Gemini 4 の暗黙キャッシュが SSD に最大12時間残るようになりました。追加の保存料金はかかりません",
    "SYS INPUT — Interactions API で、会話の途中からシステム指示やツールを差し替えられる system_input が使えます（プレビュー）",
    "ARGON — gemini-4-argon は 12/15 に停止。残り8日です。AI Studio でも選べなくなるので gemini-4-carbon へ移しましょう",
    "MCP — gemini mcp add で登録したのに動かない、という報告が出ています。設定に入った command が空になっていないかが論点です",
    "PRICE — Gemini 3.8・3.7・3.6 Flash の導入価格は 12/31 まで。残り24日で、年明けから入出力とも2倍になります",
    "TTS — gemini-3.1-flash-tts-preview は 12/18 に停止します。読み上げ機能は gemini-3.8-flash-tts などへの切り替えを",
  ],
  en: [
    "CACHE — Since 12/4, Gemini 4 implicit cache prefixes can stay on SSD for up to 12 hours, with no extra storage fee",
    "SYS INPUT — The Interactions API now takes system_input steps to swap system instructions or tools mid-conversation (preview)",
    "ARGON — gemini-4-argon shuts down on 12/15, 8 days away, and disappears from AI Studio too. Move to gemini-4-carbon",
    "MCP — People report servers added with gemini mcp add that never start. The question is whether the saved command ended up empty",
    "PRICE — Intro pricing for Gemini 3.8, 3.7 and 3.6 Flash ends 12/31, 24 days away. Input and output prices double after that",
    "TTS — gemini-3.1-flash-tts-preview shuts down on 12/18. Move speech features to gemini-3.8-flash-tts or another option",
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
