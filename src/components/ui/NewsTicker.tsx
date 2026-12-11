"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "NIGHTLY — Gemini CLI のナイトリー（12/11）で、エラーレポートを共有の一時フォルダに置かない変更が入りました。安定版は v0.73.0 のまま",
    "ARGON — gemini-4-argon は 12/15 に停止し、AI Studio でも選べなくなります。残り3日、gemini-4-carbon への置き換えを",
    "FIFO — Gemini CLI が名前付きパイプを読むと止まり、重なると全体が固まる、という報告が出ています",
    "LEARN — 学習ツールは答えを先に出さず、一緒に考える形で進みます。子どもに渡す前に10分試すと動きがわかります",
    "JSON — 構造化出力を初めて使うなら、先にスキーマを1つ決めておくと、返ってくる形が安定します",
    "PRICE — 3.8・3.7・3.6 Flash の導入価格は 12/31 で終わり、入出力とも2倍になります。残り19日、月額の見積もりを",
  ],
  en: [
    "NIGHTLY — The 12/11 Gemini CLI nightly keeps error reports out of the shared temp directory. The stable release is still v0.73.0",
    "ARGON — gemini-4-argon shuts down on 12/15 and disappears from AI Studio the same day. 3 days left to switch to gemini-4-carbon",
    "FIFO — Users report Gemini CLI hanging on a named pipe, and a few of them stalling the whole process",
    "LEARN — Guided learning works through problems with you instead of giving the answer first. Try it for 10 minutes before handing it to a child",
    "JSON — New to structured output? Decide on one schema first and the shape of each reply stays steady",
    "PRICE — Intro pricing for 3.8, 3.7 and 3.6 Flash ends 12/31 and input and output prices double. 19 days left to redo your estimate",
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
