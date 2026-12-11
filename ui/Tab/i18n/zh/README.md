# 标签页切换组件（支持无缝凹角与持久化）

跨平台标签栏组件，支持纯导航切换、函数式动态标签与带内容面板的无缝凹角页签视图。

## 使用示例

```js
const [setVal, setLabels, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  {
    active_val: 'bun',
    onChange: (val) => console.log('tab:', val),
    store_key: 'my_pm_tab'
  }
)
```

## 参数与返回值

- `dom`：挂载宿主节点
- `item_li`：标签配置数组 `[[val, label, renderPanel?], ...]`，其中 `label` 支持字符串或函数
- 可选配置对象 `{ active_val = '', onChange = null, store_key = '' }`：默认选中项值、变化回调与 `localStorage` 持久化键名
- 返回 `[setVal, setLabels, unmount]`：主动切换函数、标签文本原地更新函数与清理函数
