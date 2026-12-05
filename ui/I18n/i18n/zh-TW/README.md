# 多語言切換按鈕與虛擬滾動選擇彈出視窗

整合 `@i18n.site/lang` 語言清單，結合 `Box` 與 `Scroll`，提供無重新載入的語言切換體驗。

## 使用範例

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## 介面說明

- 預設匯出 `I18n(dom, code_li, pop_dom, onPick)`：掛載語言圖示按鈕並回傳 `unmount()`
- 命名导出 `i18nOpen(pop_dom, code_li, onPick, onClose)`：直接彈出語言選擇視窗
