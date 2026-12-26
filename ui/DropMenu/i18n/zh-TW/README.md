# 下拉操作選單

使用三角按鈕展開操作。選單顯示在瀏覽器頂層，可置於彈出視窗或滾動清單內。點擊選單外部或滾動清單時會自動收起。

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('更多操作', ['重命名', '建立副本'])
```

- `DropMenu` 適合文字操作。單一項目時，圖示與文字會一起置中。多項選單則以最長一行決定寬度，文字採用左對齊。
- 每個選單項目為 `[回調, 圖示樣式類別名稱?]`。傳入類別名稱時，可使用 `.類別名稱 > .Ico` 設定圖示。
- 第三個參數是觸發按鈕的樣式類別名稱。`DropMenu` 預設使用 `BtnIco`。
- 在 `$i18n` 回調中呼叫 `init(選單名稱, 選單項目文字清單)` 即可切換語言。按鈕與選單共用相同的無障礙名稱，懸停時不會顯示氣泡。
- 按下上下方向鍵可開啟選單或移動焦點，按下 Enter 執行操作，按下 Esc 收起選單並返回觸發按鈕。
- 呼叫 `unmount()` 可移除元件與監聽器。

## 接入要點

先提供每個項目的點擊回調，再使用 `init(trigger, label_li)` 以相同順序設定按鈕與選單項目的名稱。僅需切換語言時，重新設定標籤即可。解除安裝時請呼叫 `unmount()`。

## 參數與匯出

- 預設匯出 `DropMenu(dom, item_li, cls = 'BtnIco')`，回傳 `[init, unmount]`。每個項目為 `[pick, iconClass?]`，`cls` 是觸發按鈕的樣式類別名稱。
- 命名匯出 `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)`，回傳 `[init, buttons, unmount]`。`panel_cls` 會新增至面板的類別名稱，`fit(menu, width, height)` 用於調整浮層佈局，`nextRow(buttons, index, delta)` 則處理多行網格的方向鍵移動。
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` 接收已建立的選單項目節點，回傳 `[init, unmount]`。選取後會先收起選單，再呼叫 `onPick(index)`，同時保留連結的原生跳轉功能。外部連結選單可直接使用 [LinkMenu](https://webc.site/zh/ui/LinkMenu)。

圖示面板可使用 [DropGrid](https://webc.site/zh/ui/DropGrid)，自動收納按鈕可使用 [DropBar](https://webc.site/zh/ui/DropBar)，需要標示目前項目時可使用 [DropChoice](https://webc.site/zh/ui/DropChoice)。
