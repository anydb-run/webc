# 全局命令面板搜索组件

圆形毛玻璃搜索按钮配合弹出式筛选面板，支持 `/` 与 `Cmd+K` 快捷键、语言切换时自动无刷新更新搜索数据源、键盘上下选择及移动端软键盘自适应布局。

## 使用示例

```js
// 方式一：传入 (lang) => 列表加载器，切换语言时自动无刷新更新数据
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// 方式二：配合 $i18n 主动推送最新加载函数（面板开启期间即时生效）
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## 参数与导出

- 默认导出 `Search(dom, source, pop_dom, onPick)`：挂载搜索按钮及全局快捷键，返回 `[setList, unmount]`，`setList(nextSource)` 同样接收加载函数
- 命名导出 `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`：直接弹出搜索面板并返回关闭函数
- `source(lang)`：返回 `[name, brief, href?]` 列表或 Promise 的加载函数，切换语言时自动重新调用
