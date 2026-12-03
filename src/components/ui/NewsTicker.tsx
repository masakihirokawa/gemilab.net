"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "SYS INPUT — 12/3、Interactions API に system_input ステップ（プレビュー）。会話の途中で指示やツールを変えても、プロンプトキャッシュが残ります",
    "4 LIVE — 12/2 提供の Gemini 4 Live は、thinking_level を省くと最初の音声まで 3.8 Live の3倍超速くなります",
    "PRICE — 3.8・3.7・3.6 Flash の導入価格は 12/31 で終了。残り27日です",
    "SIGNOUT — Gemini CLI で /auth signout しても、保存した API キーが消えないという報告が出ています",
    "HISTORY — Gemini アプリ・AI Studio・API のどこに会話の履歴が残るのか。使い分ける前に一度並べて確かめておくと安心です",
    "BRIEFING — 毎朝のニュース要約は、Gemini のスケジュール設定したアクションに任せられます。まずは1件から試してみましょう",
  ],
  en: [
    "SYS INPUT — On 12/3 the Interactions API gained system_input steps (preview): change instructions or tools mid-conversation and keep the prompt cache",
    "4 LIVE — Gemini 4 Live, released 12/2, reaches first audio over 3x faster than 3.8 Live when you leave thinking_level unset",
    "PRICE — Intro pricing for 3.8, 3.7 and 3.6 Flash ends on 12/31, 27 days from now",
    "SIGNOUT — Users report that /auth signout in Gemini CLI leaves a saved API key behind",
    "HISTORY — Where does your chat history live in the Gemini app, AI Studio and the API? Worth checking before you pick one",
    "BRIEFING — A daily news digest can run as a Gemini scheduled action. Start with a single one",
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
