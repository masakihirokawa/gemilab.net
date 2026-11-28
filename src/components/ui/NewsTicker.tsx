"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "CLI 0.71.1 — Gemini CLI の安定版は v0.71.1、プレビューは v0.72.0-preview.0（ともに 11/24）のままです",
    "NIGHTLY — Gemini CLI の nightly 版は 11/26 から3日続けて公開に失敗しています。安定版には影響ありません",
    "2.5 ROUTE — 12/1 から gemini-2.5-pro は 3.8-flash、2.5-flash は 3.5-flash-lite へ自動で回ります。残り2日です",
    "CRLF — Windows で作ったファイルを編集すると、差分が全行変更に見えるという報告が出ています",
    "IMAGE — 「Gemini が画像を見られないと言う」ときの解説が、引き続きよく読まれています",
    "GEMS — 毎回書いている指示は Gem にまとめておくと、会話を始めるたびに書かずに済みます",
  ],
  en: [
    "CLI 0.71.1 — Gemini CLI stable is still v0.71.1, with v0.72.0-preview.0 as preview (both 11/24)",
    "NIGHTLY — Gemini CLI nightly builds have failed to publish three days in a row since 11/26. Stable is unaffected",
    "2.5 ROUTE — From 12/1, gemini-2.5-pro reroutes to 3.8-flash and 2.5-flash to 3.5-flash-lite. 2 days left",
    "CRLF — Users report diffs showing every line changed when editing files with Windows line endings",
    "IMAGE — Our guide to \"Gemini says it can't see your image\" remains one of the most-read pages",
    "GEMS — Typing the same instructions every time? Save them as a Gem and skip the setup",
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
