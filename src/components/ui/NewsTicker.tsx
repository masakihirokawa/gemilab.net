"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "AGENTS — Managed Agents の base_environment は 1/15 に廃止。複数の利用者がいるなら、名前の置き換えではなく Agent template へ",
    "PRICE — Gemini 3.8 Flash の導入価格は 12/31 まで。残り1日、1/1 から入力は $1.50、出力は $7.50 です",
    "HOOKS — Gemini CLI で止めるつもりのフックが、何も出力しないと素通しになる、という報告。理由も書き出しておくと安心です",
    "CACHE — 1/12 に始まるキャッシュ書き込みの料金は、cache_control で止められます。指定は今から入れておけます",
    "HISTORY — Interactions API なら、会話の履歴を毎回送らずに続けられます。保存期間は有料枠で55日、無料枠で1日です",
    "HELIUM — gemini-helium は PDF をページ画像だけで受け取るのが既定です。埋め込みテキストも要るときは content_layers で足せます",
  ],
  en: [
    "AGENTS — base_environment leaves Managed Agents on 1/15. Serving several users? Move to Agent templates, don't just rename the field",
    "PRICE — Gemini 3.8 Flash intro pricing ends 12/31. 1 day left before input goes to $1.50 and output to $7.50 on 1/1",
    "HOOKS — A Gemini CLI hook that exits with code 2 but prints nothing may not block, a user reports. Print a reason too",
    "CACHE — Paid cache writes start 1/12, and cache_control turns them off. You can add it to your requests now",
    "HISTORY — The Interactions API can carry chat history for you. It's kept 55 days on the paid tier, 1 day on the free tier",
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
