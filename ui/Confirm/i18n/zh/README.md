# 等待用户确认后再执行操作

适用于刷新令牌、删除记录等需要再次确认的操作。点击确认返回 `true`，取消、按 Esc、点击遮罩或下方关闭按钮都返回 `false`。弹窗关闭并恢复原焦点后，调用方再决定是否发起请求。

```js
if (await Confirm('刷新令牌？')) await refresh()
```

## 按操作命名按钮

```js
const accepted = await Confirm(
  '删除令牌？',
  '删除后无法恢复，关联应用将失去访问权限。',
  '删除令牌',
  '保留'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` 返回 `Promise<boolean>`。标题必填，说明默认隐藏，按钮默认显示「确认」和「取消」。
- 所有文案按纯文本展示。打开时焦点在取消按钮上，按 Tab 切换按钮，回车或空格执行当前操作。
- 每次调用独立等待。叠加打开时，Esc 只取消最上层。

## 更新文案与提前关闭

```js
const [result, init, close] = confirmOpen('删除令牌？')
init('删除令牌？', '删除后无法恢复。', '删除', '保留')
```

- 在页面的 `$i18n` 回调中调用 `init(title, detail?, accept?, cancel?)`，原地更新文案并保留焦点。默认按钮文案随语言更新。
- 页面卸载时调用 `close()`，仅取消本次确认，重复调用无影响。`await result` 的返回值与 `await Confirm(...)` 相同。
- 自定义 [Box](https://webc.site/zh/ui/Box) 布局时，`confirmMount(card, done)` 返回 `[init, unmount]`。点击按钮会调用 `done(true)` 或 `done(false)`，由外层管理关闭和卸载。
