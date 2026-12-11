# 极简原生 Web DOM 原语库

零第三方依赖的浏览器原生 DOM 操作、事件绑定与幂等清理工具集，替代手写样板代码并兼容无头 DOM 测试。

## 使用示例

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, '确定')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## 导出接口

- 节点创建：`$new(tag, cls)`、`$div(cls)`、`$b(cls)`、`$btn(cls)`（自动设置 `type="button"`）、`$span(cls)`、`$a(cls)`、`$img(cls)`、`$scroll(cls)`
- 节点读写：`$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$find(root, cls)`、`$style(el, obj)`
- 树形操作：`$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(parent, child)`、`$clear(el)`、`$root()`
- 事件与清理：`$on(el, evt, fn, opt)`（支持 `tap -> click` 映射与被动滚动监听）、`$hub(target, evt, fn)`（基于 `WeakMap + Set` 按目标事件共享单一原生监听并在归零时自动解绑）、`$esc(fn)`、`un = $un(un_li, onDone)`
