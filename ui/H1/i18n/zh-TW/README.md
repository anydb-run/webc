# 置中金屬漸層標題頭

用於頁面頂端的置中大標題與副標題組合，帶有細膩的金屬質感漸層與輕字重簡介排版。

## 使用範例

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', '極簡跨端組件庫')
```

## 參數與回傳值

- `dom`：掛載宿主節點
- `title`：主標題文字
- `brief`：副標題文字
- 回傳 `[setTitle, setBrief, unmount]`：標題更新、簡介更新與卸載清理函式
