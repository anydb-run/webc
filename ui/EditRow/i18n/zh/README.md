# 在原行编辑并保存

左侧显示字段名和当前值，空值只显示字段名。点击铅笔展开表单，按回车保存或按 Esc 取消。字段校验由 [Input](https://webc.site/zh/ui/Input) 处理。提交被拒绝或请求异常时，在操作按钮上方提示，保留草稿以便重试。

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('城市')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('所在城市', '请输入城市名')
```

- `EditRow(dom, value, editor, onSaved?, render?)` 接收当前字符串和编辑器。默认按文本展示，也可通过 `render(dom, value)` 展示头像等内容，返回可选的清理函数。
- `editor(form, value)` 返回 `[首个输入框, submit, unmount]`。提交时调用 `submit()`，成功返回新的展示字符串，拒绝返回 `null`，异常直接抛出。支持异步提交，失败后保留输入。
- `init(title, invalid?, action?)` 更新字段名、拒绝提示和图标提示，保留正在编辑的内容。外部按钮也可调用 `start(button)` 开始编辑。
- 成功后调用 `onSaved(value)`。调用 `unmount()` 清理表单和展示内容，已提交的保存仍会通知调用方。

## 单独使用展示行和表单

- `editLine(dom, onEdit, pos?)` 返回展示行。调用 `init(title, value, action)` 更新文案。左侧的 `leading` 可挂载头像，`current` 显示当前值。铅笔用 [Pop](https://webc.site/zh/ui/Pop) 显示操作提示，位置默认在左侧。点击铅笔调用 `onEdit`，离开页面调用 `unmount()`。
- `editForm(dom, editor, value, onSaved, onCancel)` 在指定容器内挂载表单，返回 `[init, unmount]`。调用 `init(invalid)` 设置拒绝提示。编辑器可接收第三个参数保存按钮，在内容就绪前设置 `disabled`。
- 只修改一行短文本时，可直接用 [InlineEdit](https://webc.site/zh/ui/InlineEdit)。
