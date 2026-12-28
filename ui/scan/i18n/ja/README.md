# scan 文字スキャンとエスケープ

Markdownと数式パーサーで共通使用する純JSツール。必要に応じてインポートするだけで、パーサー・スタイル・フォントは読み込まれません。

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

インデックスはJavaScript文字列のUTF-16コードユニットに基づいて計算され、`slice`に直接渡せます。

- `scanWhile(src, i, match)` は `i` からスキャンを開始し、`match(文字コード)` を満たさない最初の位置を返します。末尾までスキャンした場合は文字列の長さを返します。
- `skipWs(src, i)` はスペースとタブをスキップします。`runEnd(src, i, cc)` はマッチした文字の位置から開始し、連続する同じ文字の終了位置を返します。
- `pairEnd(src, start, left, right, skip, stop)` は左括弧の1つ後の位置から開始し、対応する右括弧の位置を返します。ネストおよびバックスラッシュエスケープに対応し、右括弧が欠けている場合は `-1` を返します。オプションの `skip(src, i, cc)` はスキップ対象の最後のインデックスを返し、`stop(cc)` は最外層では早期終了を許可しますが、ネスト内でトリガーされた場合は `-1` を返します。
- `escHtml(text)` はHTMLテキスト内の特殊文字をエスケープします。
