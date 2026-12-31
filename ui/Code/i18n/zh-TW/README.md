# 淺色代碼展示容器與一鍵複製

淺色微漸層玻璃質感的代碼區塊與單行命令框，內建 `Copy` 圖示複製按鈕。

## 接入要點

只展示一段文字時，用 `Code(dom, text)`。語言標識和行內模式可省略。命令變化時直接呼叫 `setText(next)`，複製按鈕會讀取更新後的內容。移除程式碼區塊時呼叫 `unmount()` 一併清理複製互動。

## 使用範例

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## 參數與返回值

- `dom`：掛載宿主節點
- `text`：初始代碼字串，後續透過 `setText(text)` 原地更新
- `lang`：可選語言識別碼
- `inline`：是否啟用單行緊湊命令模式，預設為 `false`
- 傳回 `[setText, unmount]`：內容更新函數與解除安裝清理函數
- 已有程式碼節點時，用命名匯出 `codeCopy(root, code)` 為容器新增複製按鈕。呼叫傳回的清理函數可移除按鈕並保留原程式碼。
