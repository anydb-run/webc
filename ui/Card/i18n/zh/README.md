# 无缝磨砂玻璃卡片与列表

半透明玻璃质感的链接/操作卡片及自适应网格列表，悬停时右侧浮现细箭头并支持激活态高亮。

## 使用示例

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', '一键复制组件', '/Copy']],
  { onPick: ([name]) => console.log(name) }
)
```

## 参数与导出

- 默认导出 `Card(dom, item_li, { onPick })`：挂载卡片网格，每项为 `[name, brief, href?]`，返回 `[setList, setActive, unmount]`
- 命名导出 `cardOne(dom, name, { brief, href, onTap })`：挂载单张卡片并返回 `unmount()`
