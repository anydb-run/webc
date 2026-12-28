# 全局命令面板搜索组件

圆形毛玻璃搜索按钮配合弹出式筛选面板，支持 `/` 与 `Cmd+K` 快捷键、语言切换时自动无刷新更新搜索数据源、键盘上下选择及移动端软键盘自适应布局。

## 接入要点

打开面板即可输入。组件同时加载搜索列表模块和数据，等待时显示 `Load`，失败后可重试。选择结果时 `onPick(item)` 收到完整条目，由应用决定如何导航。只想打开一次面板时调用 `searchOpen`，保存它返回的关闭函数。

## 使用示例

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

如果数据来自组件词典，可直接在词典回调内初始化。语言变化时重新调用 `init`，已打开的面板会用新列表刷新结果，保留搜索词。

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

关闭页面时先调用 `un_i18n()` 解除外部订阅，再调用 `unmount()` 关闭面板并释放快捷键。

## 参数与导出

- 调用 `Search(dom, pop_dom, onPick?)` 挂载搜索按钮和快捷键，返回 `[init, unmount]`。用 `init(sourceGet)` 设置或更换加载函数。
- 命名导出 `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`：直接弹出搜索面板并返回关闭函数
- `sourceGet(lang, signal)` 接收语言代码和可选用的取消信号，返回条目数组或解析为该数组的 Promise。每项为 `[name, brief, href?]`，分别是名称、简介和可选链接。无结果时返回 `[]`。切换语言、更换数据源或关闭面板时会中止旧信号，迟到的结果不会覆盖新列表。
- `onPick(item)` 接收选中的完整条目，无需返回值。组件调用后立即关闭面板。
