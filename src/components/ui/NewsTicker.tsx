"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "CLI 0.72.1 — Gemini CLI の安定版 v0.72.1 が 12/7 に出ました。v0.72.0 への修正を1件取り込んだ版です",
    "CACHE — 12/4 から Gemini 4 の暗黙キャッシュが SSD に最大12時間残ります。追加の保存料金はかかりません",
    "ARGON — gemini-4-argon は 12/15 に停止。残り7日です。AI Studio でも選べなくなるので gemini-4-carbon へ移しましょう",
    "WINDOWS — Windows で Gemini CLI の権限確認が失敗する、~\\ のパスが効かない、という報告が続いています。起動元とパスの書き方が論点です",
    "TTS — gemini-3.1-flash-tts-preview は 12/18 に停止します。残り10日、読み上げ機能は gemini-3.8-flash-tts などへ",
    "PRICE — Gemini 3.8・3.7・3.6 Flash の導入価格は 12/31 まで。残り23日で、年明けから入出力とも2倍になります",
  ],
  en: [
    "CLI 0.72.1 — Gemini CLI v0.72.1 shipped on 12/7 as a stable patch, picking up one fix on top of v0.72.0",
    "CACHE — Since 12/4, Gemini 4 implicit cache prefixes can stay on SSD for up to 12 hours, with no extra storage fee",
    "ARGON — gemini-4-argon shuts down on 12/15, 7 days away, and disappears from AI Studio too. Move to gemini-4-carbon",
    "WINDOWS — Windows users report failing permission checks and ~\\ paths that never expand in Gemini CLI. Check how you launch it and how paths are written",
    "TTS — gemini-3.1-flash-tts-preview shuts down on 12/18, 10 days away. Move speech features to gemini-3.8-flash-tts or another option",
    "PRICE — Intro pricing for Gemini 3.8, 3.7 and 3.6 Flash ends 12/31, 23 days away. Input and output prices double after that",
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
