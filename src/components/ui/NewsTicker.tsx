"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "CACHE — 12/3 の更新で、Interactions API は会話の途中で関数ツールを足し引きしてもプロンプトキャッシュを失わなくなりました",
    "WEB TIME — Gemini CLI のナイトリー（12/3）で、ウェブ検索に時間制限が付き、中断したときの再試行が止まるようになりました",
    "PRICE — 3.8 / 3.7 / 3.6 Flash の導入価格は 12/31 で終了。残り26日で、入力・出力とも単価が倍になります",
    "GEMINI 4 — Gemini 4 を指定したのに前のモデルの振る舞いになる、という報告が出ています。別名と実際のモデル名の確かめ方が問われています",
    "PROMPT — 最初の依頼文は「目的・材料・出力形式」の3つを書くと、書き直しの回数が減ります",
    "IMAGE — gemini-2.5-flash-image の終了は 2027/3/15。画像生成を組み込んでいるなら、置き換え先の検証は年明けからで間に合います",
  ],
  en: [
    "CACHE — As of 12/3, the Interactions API keeps your prompt cache when you add or remove function tools mid-conversation",
    "WEB TIME — The 12/3 Gemini CLI nightly puts a time limit on web search and stops retrying once a request is aborted",
    "PRICE — Introductory pricing for 3.8 / 3.7 / 3.6 Flash ends on 12/31, 26 days away. Input and output rates both double",
    "GEMINI 4 — Some report Gemini 4 behaving like the previous model even when selected. How to verify the real model behind an alias is the question",
    "PROMPT — Spell out the goal, the material and the output format in your first prompt, and you'll rewrite far less",
    "IMAGE — gemini-2.5-flash-image shuts down on 2027/3/15. If image generation is in your app, testing a replacement in January is early enough",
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
