# サイト内リフレッシュなしのインターセプトと外部リンクの新ウィンドウ開き

ブラウザ向けの純粋 JS によるリンク分類・クリックインターセプトツール。同一オリジンの HTML リンクはルーティングまたは PJAX によるリフレッシュなしの遷移到番し、外部リンクは自動的に新ウィンドウで開くよう設定される（Web 端でのみ利用可能）。

## 使用例

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## エクスポート API

- `selfLink(a, e, skip_li)`：同一オリジンの HTML リンクについてデフォルトの遷移を阻止し、`[url, same_doc, hash]` を返す（外部リンクの場合は自動的に `target="_blank"` と `rel="noopener noreferrer"` が補完され、`null` が返される）
- `linkBind(root, onNav, skip_li)`：コンテナ上で `click` イベントをプロキシし、コールバックのシグネチャは `(url, same_doc, hash, link)`、アンインストール関数を返す
- `DEFAULT_SKIP_LI`：デフォルトでスキップする静的リソースのプレフィックスリスト（`/static/`、`/ls/`、`/font/` など）
