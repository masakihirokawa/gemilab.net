"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "NIGHTLY — Gemini CLI v0.75.0-nightly.20261212 で、フックで止まったターンが次の話者判定へ流れる件などを修正",
    "ARGON — 12/15 から gemini-4-argon は gemini-4-carbon へ自動で振り替わり、Carbon の単価になります。残り2日",
    "SIGNIN — 保存済みの認証があるのにサインインを何度も求められる、という声が出ています",
    "TTS — 12/18 に TTS プレビュー3種が停止します。残り5日、gemini-3.8-flash-tts へ",
    "SCHEMA — responseSchema を Interactions API に移すときは、同じ点と違う点を先に並べると迷いません",
    "PRICE — 3.8・3.7・3.6 Flash の導入価格は 12/31 まで。残り18日、入出力とも2倍になります",
  ],
  en: [
    "NIGHTLY — Gemini CLI v0.75.0-nightly.20261212 stops hook-terminated turns from falling through to the next-speaker check",
    "ARGON — From 12/15, gemini-4-argon requests route to gemini-4-carbon at Carbon rates. 2 days left",
    "SIGNIN — Users report repeated Google sign-in prompts even after cached credentials load",
    "TTS — Three TTS preview models shut down on 12/18. 5 days left to move to gemini-3.8-flash-tts",
    "SCHEMA — Moving responseSchema to the Interactions API? List what stays the same and what changes first",
    "PRICE — Intro pricing for 3.8, 3.7 and 3.6 Flash ends 12/31. In 18 days, input and output prices double",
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
