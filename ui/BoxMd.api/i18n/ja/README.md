# 言語ごとにMarkdownドキュメントを読み込む

サイトのエントリポイントに読み込みコールバックを作成し、閲覧ポップアップまたは登録フォームに渡します。

```js
const termsLoad = markdown('/legal/$LANG/terms.md')
await BoxMd(termsLoad)
```

- `termsLoad(lang, signal)` は、URL内の `$LANG` を現在の言語に置き換え、[net](https://webc.site/zh/ui/net) を介して本文を読み込み、`[ドキュメントURL, Markdown テキスト]` を返します。
- リクエストが失敗するとエラーがスローされます。言語を切り替えるかポップアップを閉じた場合、ポップアップ側でリクエストを中断します。
