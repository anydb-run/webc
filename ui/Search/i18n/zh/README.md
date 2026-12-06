# 全局命令面板搜索组件

圆形毛玻璃搜索按钮配合弹出式筛选面板，支持 `/` 与 `Cmd+K` 快捷键、键盘上下选择及移动端软键盘自适应布局。

## 使用示例

```js
const unmount = Search(
  nav_right,
  () => [['Copy', '一键复制组件', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## 参数与导出

- 默认导出 `Search(dom, listGet, pop_dom, onPick)`：挂载搜索按钮及全局快捷键，返回 `unmount()`
- 命名导出 `searchOpen(pop_dom, listGet, onPick, onClose)`：直接弹出搜索面板并返回关闭函数
- `listGet`：支持数组或返回 `[name, brief, href?]` 列表的同步/异步函数
