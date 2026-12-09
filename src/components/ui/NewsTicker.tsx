"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "CLI 0.73 — Gemini CLI の安定版 v0.73.0 が 12/8 に出ました。Windows の IDE 連携や MCP の OAuth まわりを修正しています",
    "AGENTS — AI Studio に Managed Agents ダッシュボードが加わりました（12/8）。呼び出しや使用量を画面で追えます",
    "ARGON — gemini-4-argon と lyria-realtime-exp は 12/15 に停止します。残り5日、argon は gemini-4-carbon へ移しましょう",
    "PASTE — 貼り付けた直後の Enter が送信ではなく改行になる、という報告が出ています。処理が重いときに起きやすいようです",
    "BASICS — AI Studio で使用量と支出を月に1回見ておくと、請求の変化に早く気づけます",
    "PRICE — Gemini 3.8・3.7・3.6 Flash の導入価格は 12/31 まで。残り21日で、年明けから入出力とも2倍になります",
  ],
  en: [
    "CLI 0.73 — Gemini CLI v0.73.0 became the stable release on 12/8, with fixes for Windows IDE integration and MCP OAuth",
    "AGENTS — AI Studio added a Managed Agents dashboard on 12/8, so you can follow calls and token usage on screen",
    "ARGON — gemini-4-argon and lyria-realtime-exp shut down on 12/15, 5 days away. Move argon to gemini-4-carbon",
    "PASTE — A report says pressing Enter right after a paste inserts a newline instead of sending, especially when the CLI is busy",
    "BASICS — Checking usage and spend in AI Studio once a month helps you spot billing changes early",
    "PRICE — Intro pricing for Gemini 3.8, 3.7 and 3.6 Flash ends 12/31, 21 days away. Input and output prices double after that",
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
