# 多语言切换按钮与虚拟滚动选择弹窗

集成 `@i18n.site/lang` 语言列表，结合 `Box` 与 `Scroll` 提供无刷新语言切换体验。

## 使用示例

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## 接口说明

- 默认导出 `I18n(dom, code_li, pop_dom, onPick)`：挂载语言图标按钮并返回 `unmount()`
- 命名导出 `i18nOpen(pop_dom, code_li, onPick, onClose)`：直接弹出语言选择窗口
