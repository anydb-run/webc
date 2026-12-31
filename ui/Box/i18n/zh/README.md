# 模态弹出框（支持遮罩、关闭按钮与 Esc 关闭）

弹窗居中显示，可自定义卡片内容。点击卡片下方的圆形关闭按钮或遮罩即可关闭。叠加多个弹窗时，按 `Esc` 仅关闭最上层。

## 窄屏全屏弹窗

`Box/full.js` 默认导出 `FullBox(render, dom?, onClose?)`，返回关闭函数。宽屏显示居中的宽卡片，视口宽度不超过 760 像素时铺满可见区域。软键盘弹出时，卡片随可见高度缩小。关闭按钮移到右上角，内容避开屏幕安全区。

将顶栏标记为 `BoxHead`，可为关闭按钮留出空间。让 `BoxBody` 占满剩余高度，长列表在内容区内滚动。普通弹窗和全屏弹窗共用遮罩、键盘关闭和卸载逻辑。

```js
import FullBox from './ui/Box/full.js'

const close = FullBox((card, dismiss) => {
  const head = $div('BoxHead')
  const body = $div('BoxBody')
  $add(card, head, body)
  return mountContent(head, body, dismiss)
})
```

## 内嵌卡片

调用 `boxCard(cls?)` 创建与弹窗共用外观的卡片。用 `$add(dom, card)` 插入页面，内容由调用方挂载。内嵌卡片没有遮罩、关闭按钮和键盘监听，适合表单预览。

## 已绑定的弹窗

- [Confirm](https://webc.site/zh/ui/Confirm) 通过 `await Confirm(标题, 说明)` 等待用户确认。
- [BoxMd](https://webc.site/zh/ui/BoxMd) 通过 `await BoxMd(load)` 展示 Markdown 文档。
- [Auth](https://webc.site/zh/ui/Auth) 初始化账号管理并按需注册登录方式后直接调用 `await authOpen()`。
- [Captcha](https://webc.site/zh/ui/Captcha) 使用 `const [, open] = init(load, submit)`，然后调用 `await open()`。
- [I18n](https://webc.site/zh/ui/I18n) 和 [Search](https://webc.site/zh/ui/Search) 分别提供 `i18nOpen` 和 `searchOpen`，调用后返回手动关闭函数。

## 等待用户操作

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = '确认'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` 调用 `done()` 表示通过，返回 `true`。遮罩、关闭按钮、Esc 或中止信号都返回 `false`。关闭时先卸载内容、恢复原焦点，再结束等待。

## 管理弹窗和结果

- `boxDialog(render, cls, dom?)` 返回 `[result, close]`。调用 `done(value)` 完成并返回业务结果，调用 `close()` 关闭时 `await result` 得到 `false`。
- `boxScope(dialog)` 返回 `[open, dismiss]`。`await open(...args)` 等待结果。在所属页面卸载时调用 `dismiss()` 只关闭本页面打开的弹窗，已提交的业务操作继续执行。

## 自行控制关闭

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, '提示内容')
  $add(card, title)
  return () => {}
})
```

## 参数说明

- 默认导出 `Box(render, dom?, cls?, onClose?, closable?)` 返回手动关闭函数 `close()`。
- `render(card, boxClose)`：挂载弹窗内容并可返回清理闭包
- `dom`：挂载目标容器，默认使用 `$root()`
- `cls`：附加至根节点 `.Box` 的额外类名（如 `Wide` 宽弹窗）
- `onClose`：弹窗关闭后的通知回调
- `closable`：是否允许遮罩、关闭按钮及 `Esc` 关闭，默认 `true`
