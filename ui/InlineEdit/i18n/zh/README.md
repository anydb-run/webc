# 原地编辑单行文字

适合用户名、昵称等短文本。点铅笔或双击当前值，输入框会替换展示行并选中原文。回车或点对勾保存，按 Esc 或点叉号取消。移开焦点会保留草稿。

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('用户名', '该用户名已被占用')
```

- `rename(value)` 收到去掉首尾空格的文本。保存成功返回 `1`，拒绝返回 `0`，网络错误直接抛出。支持异步返回。
- 空白内容无法提交。内容未变时直接收起。保存失败会保留输入，修改后可重试。只有实际变更成功时才调用可选的 `onSaved(value)`。
- 最后一个参数是原生输入框的 `autocomplete`，默认为 `off`。
- `init(title, invalid?)` 更新标签和拒绝提示。切换语言时可再次调用，当前输入保持不变。
- 外部按钮可调用 `start()` 开始编辑。离开页面时调用 `unmount()`。

多个输入框一起提交时，可用 [EditRow](https://webc.site/zh/ui/EditRow) 的 `editForm` 在单独页面挂载表单。
