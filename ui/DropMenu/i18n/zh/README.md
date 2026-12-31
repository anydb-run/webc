# 下拉操作菜单

用三角按钮展开操作。菜单显示在浏览器顶层，可放在弹窗或滚动列表内。点击菜单外部或滚动列表时自动收起。

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('更多操作', ['重命名', '创建副本'])
```

- `DropMenu` 适合文字操作。单项的图标与文字一起居中。多项菜单按最长一行确定宽度，文字左对齐。
- 每个菜单项为 `[回调, 图标样式类名?]`。传入类名时，可用 `.类名 > .Ico` 设置图标。
- 第三个参数是触发按钮的样式类名。`DropMenu` 默认用 `BtnIco`。
- 在 `$i18n` 回调中调用 `init(菜单名称, 菜单项文本列表)` 即可切换语言。按钮和菜单共用同一个无障碍名称，悬停时不显示气泡。
- 按上下方向键打开菜单或移动焦点，按回车执行，按 Esc 收起并返回触发按钮。
- 调用 `unmount()` 移除组件和监听器。

## 接入要点

先提供每项的点击回调，再用 `init(trigger, label_li)` 按同一顺序设置按钮和菜单项名称。只换语言时重设标签即可。卸载时调用 `unmount()`。

## 参数与导出

- 默认导出 `DropMenu(dom, item_li, cls = 'BtnIco')`，返回 `[init, unmount]`。每项为 `[pick, iconClass?]`，`cls` 是触发按钮的样式类名。
- 命名导出 `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)`，返回 `[init, buttons, unmount]`。`panel_cls` 追加面板类名，`fit(menu, width, height)` 调整浮层布局，`nextRow(buttons, index, delta)` 处理多行网格的方向键移动。
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` 接收已创建的菜单项节点，返回 `[init, unmount]`。选择后先收起菜单，再调用 `onPick(index)`，保留链接的原生跳转。外链菜单可直接使用 [LinkMenu](https://webc.site/zh/ui/LinkMenu)。

图标面板使用 [DropGrid](https://webc.site/zh/ui/DropGrid)，自动收纳按钮使用 [DropBar](https://webc.site/zh/ui/DropBar)，需要标识当前项时使用 [DropChoice](https://webc.site/zh/ui/DropChoice)。
