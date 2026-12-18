# 标签页切换组件（支持无缝凹角与持久化）

跨平台标签栏组件，支持纯导航切换、自定义标签渲染与带内容面板的无缝凹角页签视图。

只需要短下划线标签栏时使用 [TabLine](https://webc.site/zh/ui/TabLine)。两者共用选中状态和键盘操作。左右方向键循环切换，`Home` 和 `End` 移至首尾。

## 接入要点

每项至少提供值和标签。需要自定义内容时再传 `renderPanel(panel)` 和 `labelRender(button)`。`setVal(value)` 在值变化时默认触发 `onChange(value)`，只同步界面时用 `setVal(value, false)`。卸载时调用 `unmount()`。

## 使用示例

```js
const [setVal, setLabels, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## 参数与返回值

- `dom`：挂载宿主节点
- `item_li`：标签配置数组 `[[val, label, renderPanel?, labelRender?], ...]`，`label` 固定为字符串，`labelRender(btn)` 用于在按钮内挂载自定义内容
- `active_val`：默认选中项值
- `onChange(val)`：选中项变化回调
- `store_key`：可选 `localStorage` 持久化键名
- 第六个参数 `lazy` 默认为 `false`。传入 `true` 后，每个面板首次选中时才执行 `renderPanel`，切走再回来会保留已输入的内容。需要异步加载时，面板回调可直接返回 [lazyMount](../lazyMount/) 的清理函数。
- 返回 `[setVal, setLabels, unmount]`：主动切换函数、按位置更新标签文本的函数 `setLabels([label, ...])` 与清理函数
