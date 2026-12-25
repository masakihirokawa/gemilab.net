"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "HELIUM — 12/18 に gemini-helium が GA。Free・Paid の両方で使え、gemini-4-hydrogen の後継です",
    "CACHE — 1/12 から Gemini 4 のキャッシュ書き込みは入力単価の1.25倍に。使い回しの少ない呼び出しは書き込みを止められます",
    "PRICE — Gemini 3.8 Flash の導入価格は 12/31 まで。残り5日、1/1 から入力は $1.50 になります",
    "COMPRESS — Gemini CLI で道具を何度も使う長い作業だと /compress が効かない、という報告が出ています",
    "STYLE — Gemini アプリの「スタイル」に色や作風を登録しておくと、画像の雰囲気を揃えやすくなります",
    "MAIL — AI が書いたお詫びメールは、次の連絡をいつするかが抜けがちです。送る前に日付を足しておくと安心です",
  ],
  en: [
    "HELIUM — gemini-helium went GA on 12/18 on both Free and Paid tiers, succeeding gemini-4-hydrogen",
    "CACHE — From 1/12, Gemini 4 cache writes cost 1.25x the input rate. You can turn writes off for prompts you rarely repeat",
    "PRICE — Gemini 3.8 Flash intro pricing ends 12/31. 5 days left before input rises to $1.50 on 1/1",
    "COMPRESS — A user reports /compress doing nothing in Gemini CLI during long single-prompt runs with many tool calls",
    "STYLE — Save your colors and look as a Style in the Gemini app to keep generated images consistent",
    "MAIL — AI-written apology emails often skip when you'll follow up. Add a date before you send",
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
