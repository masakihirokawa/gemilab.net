"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "LIVE1 — 12/16 に Gemini Live 1 が GA。Free・Paid の両方で、音声と映像のリアルタイム会話に使えます",
    "CLI0741 — Gemini CLI の安定版が v0.74.1 に。拡張のコピー時に内容の署名を確かめる修正が入りました",
    "TTS — gemini-3.1-flash-tts-preview は本日 12/18 に停止します。gemini-3.8-flash-tts への移行を",
    "TOKENS — 日本語の長文が10万字を超えると、CLI のトークン見積もりが約6分の1に落ちる、という報告が出ています",
    "STORE — 多言語の説明文を Gemini で下書きするときは、用語の対訳表を先に渡すと訳が揃いやすくなります",
    "TEACH — 学習ツールを授業で使う前に、答えを先に出さない使い方を教員が一度試しておくと安心です",
  ],
  en: [
    "LIVE1 — Gemini Live 1 went GA on 12/16 for real-time voice and video conversations, on both Free and Paid tiers",
    "CLI0741 — Gemini CLI stable is now v0.74.1, adding content signatures when extensions are copied",
    "TTS — gemini-3.1-flash-tts-preview shuts down today, 12/18. Time to move to gemini-3.8-flash-tts",
    "TOKENS — Users report the CLI's token estimate dropping about 6x once non-ASCII text passes 100k characters",
    "STORE — Drafting store text in several languages with Gemini? Share a glossary first for more consistent translations",
    "TEACH — Before using the learning tools in class, try the don't-give-the-answer-first mode yourself once",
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
