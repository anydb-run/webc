# 軽量で安全なMarkdownレンダリングコンポーネント

Markdownテキストをシームレスなキャンバスレイアウトノードにレンダリングし、危険なリンクプロトコルをフィルタリングして`Code`コードブロックとコピーボタンを埋め込みます。

## 導入のポイント

コンテナと Markdown テキストを渡すだけで本文を表示できます。コードブロックとコピーボタンはコンポーネントによってマウントされます。呼び出し側が既に静的 HTML を生成している場合は、`mdHydrate(root)` を使用してコードブロックを引き継ぎ、本文の重複レンダリングを回避してください。

## 使用例

```js
const [setMd, unmount] = Md(host, '# タイトル\n\n本文内容')
```

コードテキストは即座に表示されます。コードブロックに遭遇した時点で `Code` と `Copy` を読み込み、待機中は右上に小さな `Load` を表示します。読み込みに失敗しても、手動でテキストを選択することは可能です。[markdown](https://webc.site/zh/ui/markdown) の `mdOptions()` を用いてレンダリングオプションを作成し、第4引数として渡します。`setMd(next_md, next_opt)` を呼び出して内容を更新し、アンマウント時には `unmount()` を呼び出します。

## パラメータとエクスポート

- デフォルトで `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` をエクスポートします。ドキュメントコンテナをマウントし、`[setMd, unmount]` を返します。`setMd(next_md, next_opt)` で本文とオプションを置き換えます。
- `codeMount(host, code, lang)` でコードブロックをカスタマイズできます。`host` はコードブロックのプレースホルダーノード、`code` はコードテキスト、`lang` はフェンスの言語識別子です。戻り値の2項目目をアンマウント関数として使用します。省略した場合、組み込みの `Code` とコピーボタンを使用します。
- `opt` は [markdown](https://webc.site/zh/ui/markdown) のレンダリングオプションを受け取ります。`breaks`、`strip_h1`、`heading_ids`、`ext_blank`、`href_prefix`、`src_prefix`、`hrefResolve`、`mathRender`、`font_url` が含まれます。
- 任意のコールバック `onTitle(title)` は、初回レンダリング時および本文を置き換えるたびに、最初の行の h1 タイトルを同期的に受け取ります。タイトルがない場合は空文字列が渡されます。ポップアップのタイトル更新に直接使用できます。
- タイトルとメタデータの読み取りのみが必要な場合は、`@webc.site/ui/markdown.js` から `mdBrief` をインポートすることで、コンポーネントのスタイルの読み込みを回避できます。
- 名前付きエクスポート `mdSplit(md_text = '')`：最初の `# ` タイトルを概要として抽出し、`[brief, body, meta]` を返します。
- 名前付きエクスポート `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`：内容を指定ノードに直接レンダリングし、クリーンアップ関数を返します。
- `mdHydrate(root)` を命名エクスポート：静的レンダリング用の `pre.MdCode` コードブロックにコンテナを自動でラップし、`Copy` コピーボタンをアタッチ。アンロード関数を返す。
