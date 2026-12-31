# 支持按名称、简码和别名搜索的单选下拉框

输入关键词筛选选项，使用方向键和回车确认，或用鼠标、触屏点选。Esc 取消编辑并恢复原选项。离开输入框时，完整匹配的内容会自动确认。浮层使用 [dropPanel](https://webc.site/zh/ui/dropPanel) 定位，长列表复用 [Scroll](https://webc.site/zh/ui/Scroll) 的虚拟滚动条，筛选后随内容调整高度。

```js
const city = SelectSearch(form)
city.init('城市', [['tokyo', '东京'], ['paris', '巴黎']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('机场', [
  ['pudong', '上海浦东', 'PVG', ['Shanghai', '浦东']],
  ['haneda', '东京羽田', 'HND', ['Tokyo', '羽田']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` 挂载在 `dom` 内。用户确认新选项时调用 `onChange(value)`。浮层默认与输入框等宽，也可传入组合表单行作为对齐元素。
- `init(label, item_li, value?)` 原地更新标签和选项。每项为 `[唯一值, 名称, 简码?, 别名列表?]`，各字段均使用字符串，别名列表为字符串数组。名称支持部分匹配，简码和别名支持前缀匹配。设置简码时选中后显示简码，名称浮在上方。
- 省略 `value` 时保留当前选择，失效时选中首项。空列表会禁用输入框。更新列表时保留正在输入的关键词。
- `input` 是原生输入框。`getVal()` 返回已确认的值，空列表时返回空字符串。`isEditing()` 表示当前有未确认的输入。
- `setVal(value, notify = false)` 设置选项，默认不触发回调。不存在的值会被忽略。
- `unmount()` 关闭浮层并清理节点、监听和语言订阅。
