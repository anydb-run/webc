# 多语言切换按钮与虚拟滚动选择弹窗

集成 `@i18n.site/lang` 语言列表，结合 `Box` 与 `Scroll` 提供无刷新语言切换体验。

指针移入、按下或按钮获得焦点时预加载语言列表。打开时若仍在等待，弹窗内显示 `Load`；模块就绪后再打开可直接选择语言。等待时可以关闭，加载失败可在弹窗内重试。

## 接入要点

自定义应用入口先从 `ui/$i18n/_.js` 导入并调用 `init(lang_li, from_lang, initial)`。`I18n(dom)` 默认使用运行时语言列表。指定 `code_li` 可限定范围。选中时组件先调用 `setLang(code)`，再执行可选的 `onPick(code)`，适合在这里更新地址。

## 使用示例

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## 接口说明

- 默认导出 `I18n(dom, code_li, pop_dom, onPick)`：挂载语言图标按钮并返回 `unmount()`
- 命名导出 `i18nOpen(pop_dom, code_li, onPick, onClose)` 直接弹出语言选择窗口并返回关闭函数。例如 `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`。
