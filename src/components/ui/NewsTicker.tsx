"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "NIGHTLY — Gemini CLI のナイトリー（12/10）で、ワークスペースの .env からプロキシ・TLS の設定を読まない変更が入りました。安定版は v0.73.0 のまま",
    "ARGON — gemini-4-argon は 12/15 に停止し、AI Studio でも選べなくなります。残り4日、gemini-4-carbon への置き換えを",
    "RESUME — セッションを再開すると最後のメッセージが消える、という報告が出ています。記録の末尾に改行がない場合です",
    "REGION — 「お住まいの国ではまだ使えません」と出たら、アカウントの国と接続元の順に確かめると原因を絞れます",
    "USAGE — AI Studio の使用量と支出は月に1回見ておくと、導入価格が終わったあとの差にすぐ気づけます",
    "PRICE — 3.8・3.7・3.6 Flash の導入価格は 12/31 で終わり、入出力とも2倍になります。残り20日、月額の見積もりを",
  ],
  en: [
    "NIGHTLY — The 12/10 Gemini CLI nightly stops reading proxy and TLS settings from a workspace .env file. The stable release is still v0.73.0",
    "ARGON — gemini-4-argon shuts down on 12/15 and disappears from AI Studio the same day. 4 days left to switch to gemini-4-carbon",
    "RESUME — Users report that resuming a session can drop the last message when the saved log has no trailing newline",
    "REGION — Seeing \"Gemini isn't currently supported in your country\"? Check your account's country first, then where you connect from",
    "USAGE — A monthly look at usage and spend in AI Studio makes the jump after intro pricing ends easy to spot",
    "PRICE — Intro pricing for 3.8, 3.7 and 3.6 Flash ends 12/31 and input and output prices double. 20 days left to redo your estimate",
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
