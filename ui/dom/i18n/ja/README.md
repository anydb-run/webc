# ミニマルなネイティブWeb DOMプリミティブライブラリ

サードパーティ依存ゼロのブラウザネイティブDOM操作、イベントバインディング、冪等なクリーンアップのツールセット。手書きのボイラープレートコードを置き換え、ヘッドレスDOMテストにも対応。

## 使用例

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, '確定')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## エクスポートインターフェース

- ノード作成：`$new(tag, cls)`、`$div(cls)`、`$b(cls)`、`$btn(cls)`（`type="button"`を自動設定）、`$span(cls)`、`$a(cls)`、`$img(cls)`、`$scroll(cls)`
- ノードの読み書き：`$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$find(root, cls)`、`$style(el, obj)`
- ツリー操作：`$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(parent, child)`、`$clear(el)`、`$root()`
- イベントとクリーンアップ：`$on(el, evt, fn, opt)`（`tap -> click` マッピングとパッシブスクロールリスナーに対応）、`$hub(target, evt, fn)`（`WeakMap + Set` に基づき、ターゲットのイベントごとに単一のネイティブリスナーを共有し、ゼロになると自動的に解除）、`$esc(fn)`、`un = $un(un_li, onDone)`
