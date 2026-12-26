# サイト内リフレッシュなしのインターセプトと外部リンクの新ウィンドウ開き

ブラウザ向けの純JSによるリンク分類・クリックインターセプトツール。同一オリジンのHTMLリンクはルーティングに委ね、外部リンクは自動的に新規ウィンドウで開くよう設定する（Web端のみ対応）。

## 導入のポイント

コンテナ内に複数の動的リンクがある場合、`linkBind(root, onNav)` は1回のみバインドする。`onNav` はターゲットURL、同一ドキュメントかどうか、アンカー、元リンクを受け取る。すでに[ルーティング](https://webc.site/zh/ui/router) に引き継がれたページでは再バインド不要。コンテナをアンマウントする際は、返されたアンバインド関数を実行する。

## 使用例

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## エクスポート API

- `selfLink(a, e, skip_li?, local?)`：同一オリジンのHTMLリンクではデフォルトの遷移を阻止し、`[url, same_doc, hash]` を返す（外部リンクの場合は自動的に `target="_blank"` と `rel="noopener noreferrer"` を補い、`null` を返す）
- `linkBind(root, onNav, skip_li?, local?)`：コンテナ上で `click` イベントをプロキシし、コールバックのシグネチャは `(url, same_doc, hash, link)`、アンマウント関数を返す
- `DEFAULT_SKIP_LI`：デフォルトでスキップする静的リソースのプレフィックスリスト（`/static/`、`/ls/`、`/font/` など）
- `local` のデフォルトは `false`。ローカルファイルのプレビュー時に `true` を渡すと、同一プロトコルのルートパスおよびアンカーリンクをインターセプトできる。
