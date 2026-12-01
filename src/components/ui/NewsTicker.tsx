"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "2.5 ROUTE — 12/1 から gemini-2.5-pro は 3.8 Flash、gemini-2.5-flash は 3.5 Flash-Lite に自動で振り分けられ、料金も移行先の単価です",
    "CARBON — Gemini 4 Carbon・Argon の導入価格が終了。標準は入力 $4.00・出力 $20.00（各 1M トークン）です",
    "OMNI 1.1 — gemini-omni-1.1-flash は 12/3 から 1.2 Flash へ自動ルーティング。残り1日です",
    "COMPRESS — Gemini CLI の自動圧縮を繰り返しても文脈がほとんど減らない、という報告が出ています",
    "FALLBACK — モデル変更や混雑に備えるなら、再試行の回数と切替先を先に決めておくと慌てません",
    "LONG DOC — 長い資料を読ませるときは、目的と読む範囲を最初に伝えると要約の取りこぼしが減ります",
  ],
  en: [
    "2.5 ROUTE — Since 12/1, gemini-2.5-pro routes to 3.8 Flash and gemini-2.5-flash to 3.5 Flash-Lite, billed at the new model's rates",
    "CARBON — Intro pricing for Gemini 4 Carbon and Argon has ended. Standard rates: $4.00 input, $20.00 output per 1M tokens",
    "OMNI 1.1 — gemini-omni-1.1-flash starts routing to 1.2 Flash on 12/3, one day from now",
    "COMPRESS — Some Gemini CLI users report auto-compression that barely shrinks the context, round after round",
    "FALLBACK — Planning for model changes or traffic spikes? Decide your retry count and fallback model up front",
    "LONG DOC — Feeding Gemini a long document? State your goal and the part to read first, and fewer details get dropped",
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
