"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "PRICE — Gemini 3.8 Flash の導入価格は 12/31 で終了。1/1 から入力は $1.50、出力は $7.50 です",
    "VERTEX — Vertex AI の Gemini 3.6・3.7 Flash は 1/28 に終了します。Gemini API とは日付が違うので、接続先の確認を",
    "AGENTS — Managed Agents の base_environment は 1/15 に廃止。複数の利用者がいるなら、名前の置き換えではなく Agent template へ",
    "SUBAGENT — 同じ MCP サーバーを使うサブエージェントを並べると、片方が道具なしで動くことがある、という報告が出ています",
    "HELIUM — 1/1 からは 3.8 Flash と Helium の入出力の単価が同じに。キャッシュの読み出しは Helium が半額です",
    "OPENAI — OpenAI の gpt-4o と gpt-4.1 は 1/14 に API での提供が終わります。Gemini と併用している方は、呼び出しの棚卸しを",
  ],
  en: [
    "PRICE — Gemini 3.8 Flash intro pricing ends 12/31. From 1/1, input is $1.50 and output is $7.50 per 1M tokens",
    "VERTEX — Gemini 3.6 and 3.7 Flash shut down on Vertex AI on 1/28. The Gemini API has its own dates, so check where you connect",
    "AGENTS — base_environment leaves Managed Agents on 1/15. Serving several users? Move to Agent templates, don't just rename the field",
    "SUBAGENT — Run Gemini CLI subagents in parallel on one MCP server and one may lose its tools, a user reports",
    "HELIUM — From 1/1, Gemini 3.8 Flash and Helium cost the same for input and output. Cached reads are half price on Helium",
    "OPENAI — OpenAI retires gpt-4o and gpt-4.1 from its API on 1/14. Using them alongside Gemini? Find those calls now",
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
