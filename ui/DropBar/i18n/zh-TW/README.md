# 自適應圖示按鈕列

執行 `webc add DropBar`。按鈕列會依序顯示一行圓形圖示。空間不足時，最後一個位置會顯示三角形按鈕，點擊後會展開 [DropGrid](https://webc.site/zh/ui/DropGrid)。容器變寬後，更多按鈕會回到行內。

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('更多登入方式', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` 接收容器、`[回調, 圖示類別名]` 清單以及可選的按鈕列樣式類別。圖示樣式如 `.Google > .Ico` 會同時套用於行內和面板。
- `init(title, label_li, aria_li?)` 設定展開按鈕的螢幕閱讀器名稱、面板文字以及可選的行內按鈕螢幕閱讀器文字。省略第三個參數時，則重複使用面板文字。
- `unmount()` 斷開尺寸監聽、關閉彈出層並移除按鈕。
