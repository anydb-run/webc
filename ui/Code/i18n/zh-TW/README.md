# 淺色代碼展示容器與一鍵複製

淺色微漸層玻璃質感的代碼區塊與單行命令框，內建 `Copy` 圖示複製按鈕。

## 使用範例

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## 參數與返回值

- `dom`：掛載宿主節點
- `textGet`：代碼字串或傳回字串的取值函數 `() => string`
- `lang`：可選語言識別碼
- `inline`：是否啟用單行緊湊命令模式，預設為 `false`
- 傳回 `[setText, unmount]`：內容更新函數與解除安裝清理函數
