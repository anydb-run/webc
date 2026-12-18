# 透明フローティング天井型ナビゲーションバー

透明・ボーダーレスの両側スロット式ナビゲーションバー。`Lg` レイアウトトークンの `--w-max` と `--pad-x` を共有し、下部コンテンツと左右揃えされ、スクロールコンテナに合わせて下スクロールで自動的に折りたたまれ、上スクロールで浮かび上がる動作をサポート。さらに `rx.hook(true)` をベースにした `[onNav, navEmit]` をエクスポートし、ページ全体で `--nav-top` などの外部状態と連携できます。

## 使用例

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## パラメータとエクスポート

- デフォルトで `Nav(dom, scroll_view, onState)` をエクスポート：左右のスロットとスクロールによる表示/非表示のリスナーをマウントし、`[left, right, unmount]` を返します
- 名前付きエクスポート `navBind(root, scroll_view, onState)`、`onNav(fn)`、`navEmit(hide, floated)`：既存のナビゲーションノードをバインドし、表示/非表示の状態通知を共有します
