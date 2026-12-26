# 多語言切換按鈕與虛擬滾動選擇彈出視窗

整合 `@i18n.site/lang` 語言清單，結合 `Box` 與 `Scroll`，提供無重新載入的語言切換體驗。

點擊按鈕後先彈出 `Load`，再載入語言列表與捲動元件。等待時可關閉，載入失敗可在彈窗內重試。

## 接入要點

自訂應用入口先從 `ui/$i18n/_.js` 匯入並呼叫 `init(lang_li, from_lang, initial)`。`I18n(dom)` 預設使用執行時語言列表。指定 `code_li` 可限定範圍。選中時元件先呼叫 `setLang(code)`，再執行可選的 `onPick(code)`，適合在這裡更新網址。

## 使用範例

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## 介面說明

- 預設匯出 `I18n(dom, code_li, pop_dom, onPick)`：掛載語言圖示按鈕並回傳 `unmount()`
- 命名匯出 `i18nOpen(pop_dom, code_li, onPick, onClose)` 直接彈出語言選擇視窗並回傳關閉函式。例如 `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`。
