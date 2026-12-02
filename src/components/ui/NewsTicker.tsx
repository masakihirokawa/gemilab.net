"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "4 LIVE — 12/2 に Gemini 4 Live を提供。thinking_level を省くと最初の音声まで 3.8 Live の3倍超速くなります",
    "CLI 0.72 — Gemini CLI の安定版が v0.72.0 に。最後に使ったセッションから再開するよう修正されました",
    "OMNI 1.2 — 本日 12/3 から gemini-omni-1.1-flash への呼び出しは 1.2 Flash に自動で振り分けられます",
    "ACP — エディタから Gemini CLI を使うと残り枠が表示されない、という報告が出ています",
    "SPEND CAP — 支出上限を設けても請求がどこまで止まるのか、設定の注意点を整理する記事が出ています",
    "PRICE — 3.8・3.7・3.6 Flash の導入価格は 12/31 で終了。残り28日です",
  ],
  en: [
    "4 LIVE — Gemini 4 Live arrived on 12/2. Skip thinking_level and first audio comes over 3x faster than 3.8 Live",
    "CLI 0.72 — Gemini CLI v0.72.0 is now stable, and resume picks your most recently active session",
    "OMNI 1.2 — From today (12/3), calls to gemini-omni-1.1-flash are routed to 1.2 Flash",
    "ACP — Using Gemini CLI from an editor over ACP? Some users report the remaining quota never shows up",
    "SPEND CAP — A new write-up covers where a Gemini API spend cap does and doesn't stop charges",
    "PRICE — Launch pricing for 3.8, 3.7 and 3.6 Flash ends on 12/31, 28 days from now",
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
