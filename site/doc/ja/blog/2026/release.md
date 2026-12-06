---
title: WebC SSG とゼロ正規表現 Markdown エンジンがリリース
date: 2026-12-06T12:00:00Z
---

# WebC SSG とゼロ正規表現 Markdown エンジンがリリース

本日、`@webc.site/site` スタティックサイトエンジンと、自社開発のゼロ正規表現ステートマシンによる Markdown / MathML レンダリングパイプラインを正式に導入します。

## 今回のアーキテクチャアップグレード

- 宣言的な `site.nt` 設定により、多言語静的 HTML のビルド、言語切り替えスタブページ（`< 1.5KB`）、Sitemap / RSS の出力を駆動
- 純粋な文字ベースのステートマシンで CommonMark、GFM 表、タスクリスト、GitHub Alert、`$...$` / `$$...$$` 数式検出を解析
- RealFavicon 全アイコンセットを自動生成（`.favicon.hash` キャッシュで重複ラスタライズを回避）、`history.csv` を基にした多言語別チャンネルの RSS フィードも生成
- レスポンシブ対応トップナビゲーションコンポーネント `ui/Side` と `ui/NavMenu`。SEO に直出するリンクと、モバイルのジェスチャーによるドロワー操作を両立
