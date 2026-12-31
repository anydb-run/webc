# 居中壓印漸變標題頭

用於頁面頂部的居中大標題與副標題組合，透過 `background-clip: text` 與 Crisp 內陰影實現清晰的雕版質感。

## 接入要點

掛載後呼叫 `init(title, brief?)` 同步設定標題與副標題。省略第二個參數時清空副標題。切換語言時保留原節點，頁面銷毀時呼叫 `unmount()`。

## 使用範例

```js
const [init, unmount] = H1(host)
init('WebC', '極簡跨端元件庫')
```

## 參數與回傳值

- `dom`：掛載宿主節點
- `title`：主標題文字
- `brief`：副標題文字
- 回傳 `[init, unmount]`，用於更新內容與卸載元件
