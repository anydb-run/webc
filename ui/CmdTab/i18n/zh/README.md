# 多源命令切换面板

组合 `Tab`、`Select`、`Code` 与 `store` 的复合命令展示面板，支持在标签页标题内嵌下拉选项、实时联动命令输出与本地偏好持久化。

## 接入要点

每个页签都要提供 `renderCmd(value)`，返回当前选项对应的命令字符串。没有下拉选项时传空列表。页签与下拉框各自使用独立的存储键。外部参数变化后调用 `refresh()` 重算命令，卸载时调用 `unmount()`。

## 使用示例

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      '在线',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      '本地',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## 参数与返回值

- `dom`：挂载宿主节点
- `tab_li`：页签元组列表 `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`，其中 `opt_li` 为 `[[value, label, meta?], ...]` 元组列表
- `active_val`：默认激活页签键值
- `store_key`：可选页签选中持久化键名
- 返回 `[setLabels, refresh, unmount]`：动态更新页签标题、强制刷新命令内容与卸载清理函数
