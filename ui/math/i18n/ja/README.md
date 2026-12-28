# math 軽量 LaTeX からネイティブ MathML への変換とオンデマンドフォント読み込み

純粋な JS で LaTeX 数式をネイティブ MathML にコンパイルします。[Markdown](../../../markdown/i18n/zh/README.md) と [scan](../../../scan/i18n/zh/README.md) の文字スキャン、括弧のペアリング、エスケープ処理のロジックを共有し、サードパーティのパース依存はありません。

## 導入のポイント

最小限の呼び出し `mathml(tex)` がインライン数式の HTML 文字列を返します。独立した行に表示する場合は、第 2 引数に `true` を渡します。ブラウザ環境では `mathFontEnsure(url)` でフォントをロードでき、静的ページでは `mathHeadHtml(url)` でヘッダー内容を生成できます。

## 使い方

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// 静的サイト生成 (SSG) では、数式を含むページのみ site.nt の math.font 設定に基づいてヘッダータグを注入します
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## 機能

- トップレベルの式を一つずつ解析して出力し、`<annotation encoding="application/x-tex">` 内に数式ソースコードを保持します
- 上付き・下付きインデックス、分数、ルート、行列、`cases`、`align`、ギリシャ文字、微積演算子に対応
- モジュールをインポートすると `18s@0.2.26/m.css` が自動的に動的ロードされます。サイトは `site.nt` の `math.font` で設定を上書きでき、数式を含まないページではフォントとスクリプトのオーバーヘッドはゼロです

## パラメータとエクスポート

- デフォルトで `mathml(tex, block = false)` をエクスポートします。`tex` は LaTeX ソースコード、`block` が真のときは `display="block"` を追加し、ネイティブ MathML 文字列を返します。
- `mathFontEnsure(css_url = '', doc = globalThis.document)`：ドキュメントにフォントのスタイルシートと基本的な組版ルールを注入します。`doc` が指定されていない場合は `false` を返します。初回注入時は `true` を返し、既に存在する、または同内容のスタイルが既に注入済みの場合は `false` を返します。異なる `css_url` を渡すと、既存のリンク先が更新されます。
- `mathHeadHtml(css_url = MATH_CSS_URL)`：静的ページのヘッダーで使用される `<link data-webc-math>` とインライン `<style data-webc-math>` の文字列を生成します。
- 定数 `MATH_CSS`、`MATH_CSS_URL`、`MATH_FONT_FAMILY` をエクスポートします。それぞれ基本的な組版ルール、デフォルトのフォントアドレス、フォントファミリー名 `m` を提供します。
