# 透明懸浮式吸頂導航欄

透明無邊框的雙側插槽導航條，支援隨滾動容器下滑時自動收起、上滑時浮現。

## 使用範例

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## 參數與返回值

- `dom`：掛載的主機節點
- `scroll_view`：可選的滾動監聽容器，傳入後會啟用下滑收起、上滑顯示
- 回傳 `[left, right, unmount]`：左右插槽容器與解除掛載的清理函式
