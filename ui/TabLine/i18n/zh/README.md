# 短下划线标签栏

运行 `webc add TabLine`。适合在同一区域切换几种视图，例如「最近阅读」和「我的收藏」。当前标签用深色文字和短下划线标识。需要自带内容面板或保存选择时可使用 [Tab](https://webc.site/zh/ui/Tab)。

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('阅读记录', ['最近阅读', '我的收藏'])
```

- `TabLine(dom, value_li, active_val, onChange)` 按顺序挂载标签，值可用数字或字符串。页面自行渲染初始内容。
- `init(title, label_li)` 一次设置标签栏的无障碍名称和各项文案。切换语言时再次调用，保留选中项和焦点。
- 点击或按左右方向键切换标签，`Home` 和 `End` 移至首尾。选中值变化时调用 `onChange(value, keyboard)`，无需返回值。`keyboard` 表示通过方向键或首尾键切换，适合在重建表单后恢复焦点。
- `setVal('saved')` 主动切换，`setVal('saved', false)` 只同步选中状态。离开页面时调用 `unmount()`。

[Auth](https://webc.site/zh/ui/Auth) 组合本组件和 [DropChoice](https://webc.site/zh/ui/DropChoice)。手机密码和短信登录共用一个标签，下拉菜单标记当前方式。
