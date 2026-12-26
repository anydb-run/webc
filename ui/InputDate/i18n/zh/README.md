# 可手输或从日历选择日期、月份和年份

按需要选择精度。出发日期用 `InputDate`，账单月份用 `InputMonth`，毕业年份用 `InputYear`。月份和年份不补齐虚构的日或月。

```js
const departure = InputDate(form)
departure.init('出发日期')
```

## 输入与选择

- 输入 `20280229`、`2028/2/29` 或 `2028-2-29`，按回车或离开输入框后统一显示为 `2028-02-29`。无效日期保留原文并提示，按 Esc 恢复上次有效值。
- 点击右侧日历或在输入框内按 ↓ 展开。点顶部年份或月份可以跳选，左右按钮翻页。每周从周一开始。
- 在日期格内用方向键移动，Page Up 和 Page Down 翻页，回车或空格选定。按 Esc 收起，浏览期间不改变已选值。
- 底部可清空，或按设备本地日期选择今天、本月或今年。

## 精度与返回值

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('账单月份')
bill.setVal('2026-06')
graduation.init('毕业年份')
graduation.setVal('2024')
```

- 同一模块默认导出 `InputDate`，具名导出 `InputMonth`、`InputYear`。三个入口都接收挂载容器和可选的 `onChange(value)`。
- 值依次为 `YYYY-MM-DD`、`YYYY-MM`、`YYYY`，年份范围为 0001 至 9999。清空时为 `''`。仅在用户提交的有效值发生变化时通知。
- `init(label)` 更新浮动标签。切换语言时可再次调用，保留输入、选择和浏览位置。
- `setVal(text, notify = false)` 写入并整理格式。成功返回 `true`，无效时返回 `false` 并保持原值。传入 `true` 可在值变化时通知。
- `getVal()` 返回上次提交的有效值。`input` 是原生输入框，支持设置 `name`、`required`、`disabled`。读取未提交的原文用 `input.value`。
- `unmount()` 收起日历，移除节点和监听。
