# 切换一项设置

点文字、点开关或聚焦后按空格都能切换。开关使用原生复选框，支持表单提交、重置和键盘操作。

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('已有头像')
```

- `Switch(dom, checked, onChange)` 默认关闭。用户切换时调用可选的 `onChange(checked)`，传入布尔值。
- `init(text)` 设置可见标签和读屏名称。切换语言时可再次调用，开关状态保持不变。
- 用 `input.checked` 读取或设置状态。代码赋值不会触发回调。设置 `input.disabled = true` 可暂时禁用开关。
- 调用 `unmount()` 移除节点和事件监听。
