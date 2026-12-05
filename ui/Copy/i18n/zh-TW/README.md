# 一鍵複製按鈕組件（附成功狀態提示與自動重設）

跨平台複製控制元件，在 Web 與 Lynx 環境下透過同一組函式原語執行。

## 使用範例

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## 參數說明

- 掛載目標節點
- `textGet`：點擊複製時讀取要複製文字的函式 `() => string`
- 返回值：`unmount()` 清理函數，銷毀事件與語言訂閱
