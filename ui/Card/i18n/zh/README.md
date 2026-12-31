# 无缝磨砂玻璃卡片与列表

卡片可以跳转到链接，也可以触发操作。悬停时，卡片浮现浅色底和内阴影，箭头在原位淡入。按 Tab 浏览时，焦点卡片的底色和内阴影加深，标题和箭头显示主题色。原选中项的高亮暂时隐藏。

## 接入要点

调用 `Card(dom)` 挂载，再用 `init(item_li, index?)` 展示普通链接时，浏览器负责跳转。传入 `onPick(item, index)` 后，点击先切换选中项，再把原始条目和下标交给回调，由应用处理导航。用 `setActive(-1)` 清除高亮，离开页面调用 `unmount()`。

## 使用示例

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', '一键复制组件', '/Copy']], 0)
```

## 参数与导出

- `Card(dom, onPick?)` 返回 `[init, setActive, unmount]`。每项为 `[name, brief, href?]`。`init` 省略下标时保留仍有效的选中位置。
- 命名导出 `cardOne(dom, name, brief, href, onTap)`：挂载单张卡片并返回 `unmount()`
- `.Card > .Name` 采用横向弹性布局并允许换行，便于在标题旁并排展示状态标签
- `.Card.Draft`：草稿态变体，使用虚线琥珀色细边框与浅暖玻璃底色，用于在开发模式区分未发布条目
