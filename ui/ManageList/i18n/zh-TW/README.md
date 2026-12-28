# 具有優先順序與操作選單的清單

依照優先順序由高至低顯示，優先順序相同時則維持原本的排列順序。適合將目前帳號或主要聯絡方式置於第一行。原始清單不會被修改。

```js
const unmount = ManageList(
  dom,
  [['Mira', 2], ['Kai', 1]],
  ([, state]) => state,
  ([name], { row, menu }) => {
    const label = $span(),
      init = menu([[() => select(name)]])
    $txt(label, name)
    $add(row, label)
    init(name, ['選擇'])
  }
)
```

`render(item, { row, tools, menu, un_li })` 會對每個資料執行一次。將主內容掛載到 `row`，頭像或額外按鈕則掛載到 `tools`。當工具區為空時會自動省略。

`menu([[pick, iconClass?], ...])` 使用 [DropMenu](https://webc.site/zh/ui/DropMenu)，選擇後會呼叫 `pick(trigger)`。回傳的 `init(title, label_li)` 可原地更新文字內容。將額外的監聽器與子元件清理函式加入 `un_li`，離開頁面時會呼叫 `unmount()`。

## 參數與匯出

`ManageList(dom, item_li, priority, render)` 會回傳一個解除掛載的函式。

- `dom` 是掛載容器，`item_li` 是原始資料陣列，`priority(item)` 回傳數字優先順序，並按照由高至低的穩定排序方式排列，原始陣列不會被修改。
- `render(item, context)` 會針對每個資料建立內容，`context` 包含 `row`、`tools`、`menu` 和 `un_li`。`row` 是主行節點，`tools` 是工具區節點，`un_li` 則用於彙集監聽器與子元件清理函式。
- `menu(action_li)` 會建立操作選單，`action_li` 中的每個項目都是 `[pick, iconClass?]`，並回傳 DropMenu 的初始化函式 `init(title, label_li)`。
