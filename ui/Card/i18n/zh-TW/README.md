# 無縫霧面玻璃卡片與清單

半透明玻璃質感的連結/操作卡片及自適應網格清單，懸停時右側會浮現細箭頭並支援啟動狀態高亮。

## 接入要點

呼叫 `Card(dom)` 掛載，再用 `init(item_li, index?)` 展示一般連結時，由瀏覽器負責跳轉。傳入 `onPick(item, index)` 後，點擊會先切換選中項目，再將原始條目與索引交給回調，由應用程式處理導航。使用 `setActive(-1)` 清除高亮，離開頁面時呼叫 `unmount()`。

## 使用範例

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', '一鍵複製元件', '/Copy']], 0)
```

## 參數與匯出

- `Card(dom, onPick?)` 回傳 `[init, setActive, unmount]`。每個項目為 `[name, brief, href?]`。`init` 省略索引時，保留仍有效的選中位置。
- 命名匯出 `cardOne(dom, name, brief, href, onTap)`：掛載單張卡片並回傳 `unmount()`
- `.Card > .Name` 採用橫向彈性佈局並允許換行，便於在標題旁並排展示狀態標籤
- `.Card.Draft`：草稿態變體，使用虛線琥珀色細邊框與淺暖玻璃底色，用於在開發模式區分未發布條目
