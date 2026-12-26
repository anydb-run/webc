# 液态玻璃下拉选择器

纯函数定制的毛玻璃悬浮下拉选择控件，支持运行时动态更新选项文案、键盘方向键切换与外置点击关闭。

## 接入要点

用 `[value, label, meta?]` 表示一项。用户选择后触发 `onChange(value)`。程序调用 `setVal(value)` 默认静默更新，需要同步通知时传 `setVal(value, true)`。`init(opt_li, val?)` 同步更新选项与选中值，省略值时保留仍然有效的选择，否则选中首项，卸载时调用 `unmount()`。

## 使用示例

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## 参数与返回值

- `dom`：挂载宿主节点
- `opt_li`：选项元组列表 `[[value, label, meta?], ...]`，`meta` 为右侧弱化的辅助文字，如篇数，使用等宽数字
- `val`：默认选中值
- 选项节点带 `data-val`（值）、`.OptTxt`（文案）与可选 `.OptMeta`（辅助文字），便于克隆后按 DOM 重新水合
- `onChange(val)`：选项变化回调
- `Select(dom, onChange?)` 返回 `{ init, setVal, getVal, unmount }`。`getVal()` 读取当前值，`init` 不触发 `onChange`。
