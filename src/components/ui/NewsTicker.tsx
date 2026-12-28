"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "AGENTS — Managed Agents の base_environment は 1/15 に廃止。複数の利用者がいるなら、名前の置き換えではなく Agent template へ",
    "PRICE — Gemini 3.8 Flash の導入価格は 12/31 まで。残り2日、1/1 から入力は $1.50、出力は $7.50 です",
    "MCPENV — gemini mcp add の --env で、値の途中の「=」から先が消える、という報告。登録した後に settings.json を見ておくと安心です",
    "CACHE — 1/12 に始まるキャッシュ書き込みの料金は、cache_control で止められます。指定は今から入れておけます",
    "STYLE — Gemini アプリは、色や画風をそろえるなら「スタイル」、手順や資料も渡すなら「スキル」が向いているようです",
    "HELIUM — gemini-helium は PDF をページ画像だけで受け取るのが既定です。埋め込みテキストも要るときは content_layers で足せます",
  ],
  en: [
    "AGENTS — base_environment leaves Managed Agents on 1/15. Serving several users? Move to Agent templates, don't just rename the field",
    "PRICE — Gemini 3.8 Flash intro pricing ends 12/31. 2 days left before input goes to $1.50 and output to $7.50 on 1/1",
    "MCPENV — A user reports gemini mcp add dropping part of an --env value that contains an equals sign. Check settings.json after adding",
    "CACHE — Paid cache writes start 1/12, and cache_control turns them off. You can add it to your requests now",
    "STYLE — In the Gemini app, Styles suit colors and visual look, while Skills suit steps and reference files, one user finds",
    "HELIUM — gemini-helium reads PDFs as page images only by default. Need the embedded text too? Add it with content_layers",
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
