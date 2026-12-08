"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "IMAGE GA — 画像モデル gemini-nano-banana-3 が 12/8 に正式提供されました。有料枠のみで、透過 PNG や最大 8K の出力に対応します",
    "LYRIA — lyria-realtime-exp は 12/15 に停止します。自動の振り替えはなく、Live Music の接続は閉じられます",
    "ARGON — gemini-4-argon は 12/15 に停止。残り6日です。AI Studio でも選べなくなるので gemini-4-carbon へ移しましょう",
    "MCP ENV — gemini mcp add のあと、ほかのサーバーの $VAR が展開済みの値で保存される、という報告があります。settings.json を確かめましょう",
    "VS CODE — VS Code Marketplace の Gemini CLI Companion が 0.20.0 のまま、という指摘が出ています。本体は 0.72.1 です",
    "PRICE — Gemini 3.8・3.7・3.6 Flash の導入価格は 12/31 まで。残り22日で、年明けから入出力とも2倍になります",
  ],
  en: [
    "IMAGE GA — gemini-nano-banana-3 became generally available on 12/8. Paid tier only, with transparent PNGs and up to 8K output",
    "LYRIA — lyria-realtime-exp shuts down on 12/15 with no automatic rerouting. Live Music sessions will be closed",
    "ARGON — gemini-4-argon shuts down on 12/15, 6 days away, and disappears from AI Studio too. Move to gemini-4-carbon",
    "MCP ENV — A report says gemini mcp add rewrites other servers' $VAR placeholders with expanded values. Check your settings.json",
    "VS CODE — The Gemini CLI Companion on the VS Code Marketplace is reported to still be 0.20.0, while the CLI itself is at 0.72.1",
    "PRICE — Intro pricing for Gemini 3.8, 3.7 and 3.6 Flash ends 12/31, 22 days away. Input and output prices double after that",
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
