"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "PRICE — Gemini 3.8 Flash は 1/1 から入力 $1.50、出力 $7.50 に。キャッシュの読み出しと保管の単価も2倍になりました",
    "AGENTS — Managed Agents の base_environment は 1/15 に廃止。残り14日です。複数の利用者がいるなら Agent template へ",
    "GREP — ripgrep の無い環境では、Gemini CLI の検索があるはずのファイルを見落とすことがある、という報告が出ています",
    "MINIS — Workspace に見覚えのない「Personal minis」のグループ。ある管理者が監査ログを見ると、作ったのは Google のシステムでした",
    "MINUTES — 「金曜日まで」が、AI の議事録で「今週の金曜日」に変わった例。期限は元の発言と照らしておくと安心です",
    "OPENAI — OpenAI の gpt-4o と gpt-4.1 は 1/14 に API での提供が終わります。Gemini と併用している方は、呼び出しの棚卸しを",
  ],
  en: [
    "PRICE — Gemini 3.8 Flash now costs $1.50 input and $7.50 output per 1M tokens. Cached reads and storage doubled on 1/1 too",
    "AGENTS — base_environment leaves Managed Agents on 1/15, 14 days from now. Serving several users? Move to Agent templates",
    "GREP — Without ripgrep installed, Gemini CLI search can miss files that are there and say nothing, a user reports",
    "MINIS — Spotted a Personal minis group you never made in Workspace? One admin's audit log showed Google's own system created it",
    "MINUTES — \"By Friday\" became \"by this Friday\" in one set of AI meeting notes. Check deadlines against what was said",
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
