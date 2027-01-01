"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "STORE — Gemini API の File Search では、元のファイルは48時間で消えますが、取り込んだデータは自分で消すまで残ります",
    "AGENTS — Managed Agents の base_environment は 1/15 に廃止。残り13日です。複数の利用者がいるなら Agent template へ",
    "MODEL — Gemini CLI で 3.1 Flash-Lite を指定しても、3.5 Flash-Lite が呼ばれる、という報告が出ています",
    "DIARY — 日記に書いていないことは答えないチャットの作り方。広すぎる質問には、時期やテーマを聞き返すそうです",
    "OCR — くずし字37ページの読み取り。画像だけを AI に渡すと誤りは64%、専用 OCR の下読みを添えると19%だったそうです",
    "VERTEX — Vertex AI の Gemini 3.6 Flash と 3.7 Flash は 1/28 に終了します。Gemini API とは別の日程なので、接続先の確認を",
  ],
  en: [
    "STORE — With File Search in the Gemini API, raw files go after 48 hours, but imported data stays until you delete it",
    "AGENTS — base_environment leaves Managed Agents on 1/15, 13 days from now. Serving several users? Move to Agent templates",
    "MODEL — Gemini CLI can call 3.5 Flash-Lite even when you ask for 3.1 Flash-Lite, a user reports",
    "DIARY — One developer built a journal chat that won't answer beyond what you wrote. If a question is too broad, it asks back",
    "OCR — On 37 pages of old Japanese script, AI alone got 64% of characters wrong. With a dedicated OCR draft, it was 19%",
    "VERTEX — Gemini 3.6 Flash and 3.7 Flash retire on Vertex AI on 1/28. The Gemini API has its own dates, so check which you use",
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
