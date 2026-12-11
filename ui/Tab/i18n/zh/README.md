# 标签页切换组件（支持无缝凹角与持久化）

跨平台标签栏组件，支持纯导航切换、自定义标签渲染与带内容面板的无缝凹角页签视图。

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
- 返回 `[setVal, setLabels, unmount]`：主动切换函数、按位置更新标签文本的函数 `setLabels([label, ...])` 与清理函数
