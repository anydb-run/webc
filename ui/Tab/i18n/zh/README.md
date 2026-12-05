# 标签页切换组件（支持可选面板与本地持久化）

跨平台标签栏组件，支持纯导航标签切换及带内容面板的页签视图。

## 使用示例

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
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
- `item_li`：标签配置数组 `[[val, label, renderPanel?], ...]`，其中 `label` 支持字符串或函数
- `active_val`：默认选中项值
- `onChange(val)`：选中项变化回调
- `store_key`：可选 `localStorage` 持久化键名
- 返回 `[setVal, unmount]`：主动切换函数与清理函数
