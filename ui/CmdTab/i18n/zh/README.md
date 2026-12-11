# 多源命令切换面板

组合 `Tab`、`Select`、`Code` 与 `store` 的复合命令展示面板，支持在标签页标题内嵌下拉选项、实时联动命令输出与本地偏好持久化。

## 使用示例

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    ['online', '在线', ['cdn.jsdelivr.net'], (h) => 'import ... ' + h, 'js', 'cdn_key'],
    ['local', '本地', ['bun', 'npx'], (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box', 'sh', 'pm_key']
  ],
  { active_val: 'online', store_key: 'tab_key' }
)
```

## 参数与返回值

- `dom`：挂载宿主节点
- `tab_li`：页签元组列表 `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`
- 可选配置对象 `{ active_val = '', store_key = '' }`：默认激活页签键值与选中的持久化键名
- 返回 `[setLabels, refresh, unmount]`：动态更新页签标题、强制刷新命令内容与卸载清理函数
