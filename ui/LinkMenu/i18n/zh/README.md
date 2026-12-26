# 顶栏外链菜单

把代码托管平台、社交账号或其他外链放在同一个按钮里。每个链接都在新标签页打开，也可以用浏览器的右键菜单复制地址。

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` 按传入顺序展示链接。每项为 `[键名, 地址]`，请传入可信的 HTTP 或 HTTPS 地址。
- 空列表不显示按钮。只有一项时，点击图标直接打开链接。多项时，点击按钮或按上下方向键展开菜单，再用方向键选择，按回车打开。按 Esc 收起并将焦点移回按钮。
- `github` 和 `atomgit` 自带图标与平台名称。其他键默认显示链环图标和键名。键名也是链接的 CSS 类名，可用 `:is(.LinkMenu.bsky, .LinkMenu .bsky)` 设置 `--link-icon: url('./svg/bsky.svg')`。
- 可在 `$i18n` 回调中调用 `init(菜单名称, 链接名称列表)`，按原顺序更新名称并保留焦点。省略名称列表时使用默认名称。单个链接使用列表中第一项作为按钮名称。
- `unmount()` 收起菜单，移除节点和监听器，可重复调用。
