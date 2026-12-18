# 依標籤篩選卡片的下拉選取器

將伺服器端直接輸出的 `.TagFilter` 下拉選取器（`ui/Select` 的 DOM 結構）水合為可互動的 `Select`；選取標籤後，隱藏 scope 內不符的 `.TlCard`，以及沒有可見卡片的 `.TlYear`。

## 使用範例

```js
// 頁面直接輸出或複製取得之 scope 內含 .TagFilter 與 .TlCard[data-tag]
const un = tagFilter(scope)
```

## 規範

- 選項節點 `.Opt[data-val]`，空 `data-val` 代表全部；`.OptTxt` 為標籤名稱，可選之 `.OptMeta` 為文章數量
- 卡片 `.TlCard[data-tag]` 以空白分隔多個標籤 slug
- 回傳解除安裝函式；對複製出的抽屜內容可再次呼叫，各自獨立篩選
