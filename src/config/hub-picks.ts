// カテゴリ一覧（1 ページ目）の先頭「まず読む記事」に出す手選びのページ（2026-12-25）。
// 検索で表示のあるページ（_quality_audit/_demand/gsc_page_queue_*.tsv）から選ぶ。path はロケール接頭辞なし（/articles/{category}/{slug} か /blog/{slug}）。
// 存在しない・noindex のものは lib/hub.ts が黙って落とす。空のカテゴリは「検索に出している記事を更新の新しい順」で埋まる。
export const HUB_PICKS: Record<string, string[]> = {};
