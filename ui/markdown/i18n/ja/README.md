# markdown 正規表現ゼロ状態マシン Markdown パーサー

純粋な JS 状態マシンで実装した CommonMark / GFM / Frontmatter / Math Markdown パーサー兼 HTML コンパイラ。コア解析コードは正規表現を一切使用せず、同型 HTML セキュリティフィルターを内蔵し、必要に応じて `ui/math` を動的にインポートして数式をレンダリングします。

## 使い方

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` と `toHtml(md_text, opt)` はレンダリングオプションを共有します。`mdOptions()` を呼び出すたびに独立したインスタンスが作成されます。

- `setBreaks`、`setStripH1`、`setHeadingIds`、`setExtBlank` はそれぞれ、改行、H1 タイトルの削除、見出し ID の生成、外部リンクの新ウィンドウでの開きを制御します。
- `setPrefix(href_prefix, src_prefix = '')` は、リンクとリソースのプレフィックスを一度に設定します。リソースのプレフィックスが空の場合、リンクのプレフィックスを再利用します。
- `setHrefResolve(resolve)` は、カスタムのリンク解決関数を設定します。シグネチャは `resolve(raw, is_img)` で、`is_img` が画像アドレスかどうかを区別します。空でない文字列が返された場合はそれを優先的に使用し、空の値が返された場合はプレフィックスの結合にフォールバックします。
- `setMathRender(render)` は、数式のレンダリング関数を注入します。シグネチャは `render(tex, display)` で、`display` が真のときはブロックレベルの数式をレンダリングします。省略された場合はデフォルトの MathML を返します。
- `setMathFont(url)` は、非同期レンダリング時に読み込むフォントのスタイルシートを指定します。空の文字列で読み込みを無効にします。
- `parse(md_text = '')` は、ブロックレベルの AST、`meta`、`has_math` を返します。`mdBrief(md_text = '')` は `[title, body, meta]` を返します。`render(md_text = '', opt?)` と `toHtml(md_text = '', opt?)` は `{ html, title, desc, toc_li, meta, has_math }` を返します。

## 特徴

- ゼロ正規表現・純文字状態マシン、ブラウザ・Node・Bunに対応
- フロントマター（認識するのは `tag`、`date`、`author`、`publish` のみで、いずれも省略可能。`tag` は `#a #b` の形式またはリスト記法に対応。`publish: false` に設定されたページは、開発モードでは下書きとしてプレビューし、公開ビルド時はスキップ。タイトルは最初の H1 のみ採用）、GFM テーブル、タスクチェックボックス、GitHub Alert 引用ブロック、見出しアンカー TOC に対応
- 同型状態マシンによる XSS フィルターを内蔵（`javascript:`、`vbscript:`、画像以外の `data:`、および危険なタグ/イベントをブロック）
- 価格 `$100` とインライン数式 `$E=mc^2$` / `$$...$$` を自動で区別し、必要に応じて `../math/_.js` を動的にインポート
