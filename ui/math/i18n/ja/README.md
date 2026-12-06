# math 軽量 LaTeX からネイティブ MathML への変換とオンデマンドフォント読み込み

依存関係ゼロ、純 JS による LaTeX 数式パーサーとネイティブ MathML コンパイラ。セルフホストの Latin Modern Math WOFF2 フォントとオンデマンドインジェクションツールを内蔵。

## 使い方

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// クライアントサイドで @font-face とタイポグラフィスタイルをオンデマンド注入
mathFontEnsure()

// 静的サイト生成 (SSG) では数式を含むページのみにヘッダータグを注入
const head_tags = mathHeadHtml('/font/math.woff2')
```

## 機能

- レクサ解析と AST コンパイルにより、ネイティブの `<math>`、`semantics`、`<annotation encoding="application/x-tex">` を出力
- 上付き・下付きインデックス、分数、ルート、行列、`cases`、`align`、ギリシャ文字、微積演算子に対応
- セルフホストの `font/math.woff2`（Latin Modern Math）を `ui/markdown` と組み合わせてオンデマンドで動的ロード。数式のないページではフォント・スクリプトのオーバーヘッドはゼロ
