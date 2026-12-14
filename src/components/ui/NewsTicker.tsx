"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "TRANSCRIBE — 12/10 に Gemini Transcribe 1 が Interactions API で使えるようになりました",
    "ARGON — 本日 12/15 から gemini-4-argon は gemini-4-carbon へ自動で振り替わり、AI Studio では選べません",
    "RESUME — --resume で再開すると計画やログが消える、という報告が Gemini CLI に出ています",
    "CACHE — 2027/1/12 から Gemini 4 のキャッシュ書き込みは入力単価の1.25倍に。残り28日、opt out も選べます",
    "IMAGE — 外部 URL の画像で 429 が出るときは、Base64 か Files API に寄せる手があります",
    "NEON — Argon の後は、深く考える用途なら Carbon、速さ重視なら Neon と用途で選べます",
  ],
  en: [
    "TRANSCRIBE — Gemini Transcribe 1 landed in the Interactions API on 12/10",
    "ARGON — As of today (12/15), gemini-4-argon routes to gemini-4-carbon and is no longer selectable in AI Studio",
    "RESUME — Gemini CLI users report --resume wiping the session's plans and activity log",
    "CACHE — From 2027/1/12, Gemini 4 cache writes cost 1.25x the input rate. 28 days left, and you can opt out",
    "IMAGE — Hitting 429 with image URLs? Sending Base64 or using the Files API is an option",
    "NEON — After Argon: pick Carbon for deeper reasoning, Neon when speed matters",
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
