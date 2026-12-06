# @webc.site/web

浏览器原生 DOM 极简操作原语库，无虚拟 DOM 与运行时模板解析开销。

所有接口在 [Lynx](https://lynxjs.org/) 构建模式下可被 [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) 自动映射至等价的 [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) 节点原语。

## 使用

演示来自 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js)：

```js
import { $add, $btn, $div, $on, $style, $toggle, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// 挂载带点击复制动作的状态条并返回卸载函数
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $btn('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $toggle(root, 'Done', true)
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    $rm(dom, root)
  }
}

export default mount
```

## 接口

### 节点创建

以下函数创建对应标签元素，并在传入非空 `cls` 时设置 `className`：

- `$new(tag, cls)`：按任意标签名创建元素
- `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)`：创建常用语义节点
- `$btn(cls)`：创建 `type="button"` 原生按钮节点（自带键盘回车/空格、焦点与无障碍支持）
- `$scroll(cls)`：创建滚动容器元素
- `$root()`：返回 `document.body`

### 节点操作

- `$txt(el, text)`：设置 `textContent`，传入 `null` 或 `undefined` 时置空字符串
- `$cls(el, cls)`：覆盖元素的 `className`
- `$toggle(el, cls, on)`：基于 `classList.toggle` 按需增删单个类名而不覆盖其他类名（返回布尔结果）
- `$attr(el, key, val)`：写入属性值；`val` 为 `true` 时写入空属性，`false`、`null` 或 `undefined` 时移除属性
- `$style(el, style_obj)`：支持内联样式字符串或直接合并样式对象
- `$add(parent, ...child_li)`：向末尾批量追加子节点
- `$ins(parent, child, ref)`：在 `ref` 节点前插入子节点（省略 `ref` 时追加至末尾）
- `$rm(parent, child)`：优先调用 `child.remove()` 幂等移除节点（不支持时降级 `parent.removeChild`）

### 事件监听

- `$on(el, evt, fn, opt)`：绑定事件监听并返回解绑函数；将 `tap` 自动映射为 `click`，且对 `scroll`/`wheel`/`touchstart`/`touchmove` 默认启用 `{ passive: true }`
- `$esc(fn)`：在 `document.body` 监听 `keyup` 的 `Escape` 按键；若当前焦点在 `INPUT` 或 `TEXTAREA` 内先执行失焦，否则触发 `fn()`，并返回解绑函数

### css 与 cssLoad

从 `@webc.site/web/css.js` 导入，供独立打包与在线 URL 导入组件自动挂载去重样式：

- `css(txt, root = document)`：按文本内容对 `root` 去重，优先通过 `CSSStyleSheet` 与 `adoptedStyleSheets` 注入，不支持时降级写入 `<style>` 节点
- `cssLoad(url, doc = document)`：按规范化 URL 去重，向 `document.head` 追加 `<link rel="stylesheet">`

### clipWrite

从 `@webc.site/web/clip.js` 导入，调用浏览器 `navigator.clipboard.writeText(text)` 写入文本。

### scrollBind

从 `@webc.site/web/scroll.js` 导入：

- `scrollBind(root, view, inner, bar, si, is_h = false)`：在 `view` 与 `inner` 上绑定悬停拖拽虚拟滚动条 `bar` / 滑块 `si`，通过 `ResizeObserver` 与微任务自动同步尺寸，返回 `[sync, unmount]` 控制元组。
