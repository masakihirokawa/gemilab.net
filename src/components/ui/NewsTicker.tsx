"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "LYRIA — 12/15 に lyria-realtime-exp と Live Music が停止します。振り替え先はありません",
    "ARGON — 明日 12/15 から gemini-4-argon は gemini-4-carbon へ自動で振り替わり、Carbon の単価になります",
    "CONFIG — CLI に書いた設定のいくつかが、エラーも出ずに効いていない、という報告が出ています",
    "TTS — 12/18 に TTS プレビュー3種が停止します。残り4日、gemini-3.8-flash-tts へ",
    "PRICE — 3.8・3.7・3.6 Flash の導入価格は 12/31 まで。残り17日、入出力とも2倍になります",
    "MODEL — モデル ID を設定の1か所にまとめておくと、振り替えの日に直す場所が1つで済みます",
  ],
  en: [
    "LYRIA — lyria-realtime-exp and Live Music shut down on 12/15, with no replacement routing",
    "ARGON — Starting tomorrow (12/15), gemini-4-argon requests route to gemini-4-carbon at Carbon rates",
    "CONFIG — Users report several Gemini CLI settings that load without errors but have no effect",
    "TTS — Three TTS preview models shut down on 12/18. 4 days left to move to gemini-3.8-flash-tts",
    "PRICE — Intro pricing for 3.8, 3.7 and 3.6 Flash ends 12/31. In 17 days, input and output prices double",
    "MODEL — Keep model IDs in one place in your config so a reroute day means one edit, not ten",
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
