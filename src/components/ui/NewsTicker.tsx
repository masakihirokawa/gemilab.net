"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "HELIUM — gemini-helium は PDF をページ画像だけで受け取るのが既定です。埋め込みテキストも要るときは content_layers で足せます",
    "PRICE — Gemini 3.8 Flash の導入価格は 12/31 まで。残り3日、1/1 から入力は $1.50、出力は $7.50 です",
    "DOTENV — gemini extensions config を workspace 指定で使うと .env の値が欠ける、という報告。先に控えを取っておくと安心です",
    "VOICE — 音声対話の日本語は、文字起こしと実際の声が違うことがあるそうです。番号や日時は、音でも確かめておくと安心です",
    "CACHE — 1/12 に始まるキャッシュ書き込みの料金は、cache_control で止められます。指定は今から入れておけます",
    "TTS — 音声のプレビュー版3種は 1/30 に停止。移行先は gemini-3.8-flash-tts か flash-lite-tts です",
  ],
  en: [
    "HELIUM — gemini-helium reads PDFs as page images only by default. Need the embedded text too? Add it with content_layers",
    "PRICE — Gemini 3.8 Flash intro pricing ends 12/31. 3 days left before input goes to $1.50 and output to $7.50 on 1/1",
    "DOTENV — A user reports gemini extensions config cutting off .env values at workspace scope. Back up the file first",
    "VOICE — In Japanese voice chats, the transcript and the audio don't always match. Listen back to numbers and dates",
    "CACHE — Paid cache writes start 1/12, and cache_control turns them off. You can add it to your requests now",
    "TTS — Three preview TTS models shut down 1/30. Move to gemini-3.8-flash-tts or gemini-3.8-flash-lite-tts",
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
