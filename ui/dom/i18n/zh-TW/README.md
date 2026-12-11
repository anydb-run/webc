# 極簡原生 Web DOM 原語庫

零第三方依賴的瀏覽器原生 DOM 操作、事件綁定與冪等清理工具集，替代手寫樣板代碼並相容無頭 DOM 測試。

## 使用範例

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, '確定')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## 匯出介面

- 節點建立：`$new(tag, cls)`、`$div(cls)`、`$b(cls)`、`$btn(cls)`（自動設定 `type="button"`）、`$span(cls)`、`$a(cls)`、`$img(cls)`、`$scroll(cls)`
- 節點讀寫：`$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$find(root, cls)`、`$style(el, obj)`
- 樹形操作：`$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(parent, child)`、`$clear(el)`、`$root()`
- 事件與清理：`$on(el, evt, fn, opt)`（支援 `tap -> click` 映射與被動滾動監聽）、`$hub(target, evt, fn)`（基於 `WeakMap + Set` 按目標事件共享單一原生監聽並在歸零時自動解綁）、`$esc(fn)`、`un = $un(un_li, onDone)`
