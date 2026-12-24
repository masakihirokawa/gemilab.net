"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "HELIUM — 12/18 に gemini-helium が GA。Free・Paid の両方で使え、gemini-4-hydrogen の後継です",
    "CLI — Gemini CLI の安定版は v0.74.1、preview は v0.75.0-preview.1 です",
    "PRICE — Gemini 3.8 Flash の導入価格は 12/31 まで。残り6日、1/1 から入力は $1.50 になります",
    "REWIND — Gemini CLI で会話を圧縮すると、前の編集を /rewind で戻せなくなる、という報告が出ています",
    "TTS — TTS プレビュー3種の停止日は 2027/1/30 です。移行先は gemini-3.8-flash-tts など",
    "THINKING — Helium の思考レベルは既定が high です。替える前に low でも足りるか試すと、費用を抑えやすくなります",
  ],
  en: [
    "HELIUM — gemini-helium went GA on 12/18 on both Free and Paid tiers, succeeding gemini-4-hydrogen",
    "CLI — Gemini CLI stable is v0.74.1, with v0.75.0-preview.1 on the preview channel",
    "PRICE — Gemini 3.8 Flash intro pricing ends 12/31. 6 days left before input rises to $1.50 on 1/1",
    "REWIND — A user reports Gemini CLI's /rewind losing track of earlier file edits once the chat is compressed",
    "TTS — The three TTS preview models shut down on 2027/1/30. Move to gemini-3.8-flash-tts or similar",
    "THINKING — Helium defaults to high thinking. Try low on your own task before switching to keep costs in check",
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
