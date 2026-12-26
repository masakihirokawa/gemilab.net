"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "LIVE1 — 12/16 に gemini-live-1 が GA。70以上の言語に対応し、Free と Paid の両方で使えます",
    "PRICE — Gemini 3.8 Flash の導入価格は 12/31 まで。残り4日、1/1 から入力は $1.50、出力は $7.50 です",
    "TIMEOUT — gemini mcp add の --timeout に 5s と書くと設定ファイルが壊れる、という報告。単位なしのミリ秒で指定します",
    "TTS — 音声のプレビュー版3種は 1/30 に停止。移行先は gemini-3.8-flash-tts か flash-lite-tts です",
    "CACHE — 1/12 に始まるキャッシュ書き込みの料金は、cache_control で止められます。指定は今から入れておけます",
    "TASKS — 定期タスクに確認待ちの作業を混ぜると、そこで止まりがちです。確認が要るものは分けておくと安心です",
  ],
  en: [
    "LIVE1 — gemini-live-1 went GA on 12/16 with 70+ languages, on both Free and Paid tiers",
    "PRICE — Gemini 3.8 Flash intro pricing ends 12/31. 4 days left before input goes to $1.50 and output to $7.50 on 1/1",
    "TIMEOUT — A user reports gemini mcp add --timeout 5s breaking settings.json. Pass plain milliseconds instead",
    "TTS — Three preview TTS models shut down 1/30. Move to gemini-3.8-flash-tts or gemini-3.8-flash-lite-tts",
    "CACHE — Paid cache writes start 1/12, and cache_control turns them off. You can add it to your requests now",
    "TASKS — Scheduled tasks tend to stall when a step waits for your approval. Keep those steps in a separate task",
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
