# markdown 正規表現ゼロ状態マシン Markdown パーサー

純粋な JS 状態マシンで実装した CommonMark / GFM / Frontmatter / Math Markdown パーサー兼 HTML コンパイラ。コア解析コードは正規表現を一切使用せず、同型 HTML セキュリティフィルターを内蔵し、必要に応じて `ui/math` を動的にインポートして数式をレンダリングします。

## 使い方

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// 非同期レンダリング：数式が検出された場合にのみ ui/math と WOFF2 フォントを動的にロード
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// 同期解析とレンダリング
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## 特徴

- ゼロ正規表現・純文字状態マシン、ブラウザ・Node・Bunに対応
- Frontmatter（`tag`、`date`、`author`、`publish` のみを認識。いずれも省略可能。`tag: #a #b` またはリスト形式も可。`publish: false` のページはビルド時に直接スキップ。タイトルは最初の H1 のみを取得）のサポート、GFM 表、タスクチェックボックス、GitHub Alert 引用ブロック、見出しのアンカー付き TOC
- 同型状態マシンによる XSS フィルターを内蔵（`javascript:`、`vbscript:`、画像以外の `data:`、および危険なタグ/イベントをブロック）
- 価格 `$100` とインライン数式 `$E=mc^2$` / `$$...$$` を自動で区別し、必要に応じて `../math/_.js` を動的にインポート
