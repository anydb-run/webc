# 可查看密码的输入框

运行 `webc add InputPassword`。组件复用 [Input](https://webc.site/zh/ui/Input) 的浮动标签和原生输入框。点击右侧眼睛图标切换显示与隐藏，保留输入值和光标位置。

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('新密码', '请输入新密码')
```

- `InputPassword(dom, value?, cls?)` 默认隐藏密码，初始值为空。`cls` 支持 `Sm`、`Err` 等 [Input 样式](https://webc.site/zh/ui/Input)。
- 登录默认使用 `current-password`。注册或重置密码时把 `input.autocomplete` 设为 `new-password`。
- `init(label, hint?)` 一次更新标签和聚焦提示，省略提示时清除旧提示。可在 `$i18n` 回调中调用。查看按钮的读屏文本由组件自行更新。
- 设置 `input.disabled = true` 时隐藏查看按钮。调用 `unmount()` 清空密码，移除节点和监听。
