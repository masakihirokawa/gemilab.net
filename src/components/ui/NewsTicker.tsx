"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "LIVE — 12/2 に gemini-4-live と gemini-4-live-translate が公開されました。3.1 Flash Live preview の移行先も gemini-4-live です",
    "ARGON — gemini-4-argon は 12/15 に停止し、AI Studio でも選べなくなります。残り9日。移行先は gemini-4-carbon",
    "TELEMETRY — logPrompts を切ってもテレメトリにシステム指示が出ていく、という報告が出ています。送られる範囲の確かめ方が問われています",
    "TTS — 読み上げの gemini-3.1-flash-tts-preview は 12/18 に止まります。移行先は gemini-3.8-flash-tts です",
    "MODEL ID — 移行したあとは、指定したモデル ID と応答に返る ID を突き合わせると、切り替え漏れに気づけます",
    "PRICE — 3.8・3.7・3.6 Flash の導入価格は 12/31 まで。年明けからの月額を今のうちに見積もっておくと安心です",
  ],
  en: [
    "LIVE — gemini-4-live and gemini-4-live-translate launched on 12/2. gemini-4-live is now the listed replacement for 3.1 Flash Live preview",
    "ARGON — gemini-4-argon shuts down on 12/15 and leaves the AI Studio picker the same day. 9 days left. Move to gemini-4-carbon",
    "TELEMETRY — A report says system instructions still reach telemetry with logPrompts off. People want a way to check what actually leaves",
    "TTS — gemini-3.1-flash-tts-preview stops on 12/18. The replacement is gemini-3.8-flash-tts",
    "MODEL ID — After a migration, compare the model ID you asked for with the one in the response to catch anything you missed",
    "PRICE — Intro pricing for 3.8, 3.7 and 3.6 Flash ends 12/31. Worth estimating January's bill now",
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
