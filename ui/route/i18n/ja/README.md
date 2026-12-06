# 軽量 History API 単一ページルーティング

ブラウザの History API に基づく純粋な JS 単一ページルーティングツール（Web 環境のみ対応、Lynx には非対応）。同一オリジンの相対リンクを自動的にインターセプトし、前進・後退をサポートする。

## 使用例

```js
import { routeInit } from './ui/route/_.js'

const [go, unmount] = routeInit((path) => {
  renderPage(path)
})
```

## エクスポート API

- `pathNorm(pathname)`：パスの前後の不要なスラッシュを除去して正規化する
- `routeInit(onRoute, skip_li)`：`popstate` とサイト内の `<a>` クリックによる遷移を監視（デフォルトで `/doc/`、`/ls/` などの静的パスプレフィックスはスキップ）、`[go, unmount]` を返す
