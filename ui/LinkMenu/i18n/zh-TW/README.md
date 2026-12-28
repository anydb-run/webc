# 頂欄外部連結選單

將代碼託管平台、社群帳號或其他外部連結整合在同一個按鈕中。每個連結都會在新分頁開啟，也可以使用瀏覽器的右鍵選單複製網址。

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` 會按照傳入的順序顯示連結。每個項目皆為 `[鍵名, 網址]`，請傳入可信的 HTTP 或 HTTPS 網址。
- 如果清單為空，則不會顯示按鈕。當只有一項連結時，點擊圖示即可直接開啟連結。當有多項連結時，點擊按鈕或按下上下方向鍵即可展開選單，再使用方向鍵選擇，按下 Enter 開啟連結。按下 Esc 可收起選單並將焦點移回按鈕。
- `github` 和 `atomgit` 會自動附上圖示與平台名稱。其他鍵預設會顯示鏈結圖示與鍵名。鍵名同時也是連結的 CSS 類別名稱，可使用 `:is(.LinkMenu.bsky, .LinkMenu .bsky)` 設定 `--link-icon: url('./svg/bsky.svg')`。
- 可在 `$i18n` 回調中呼叫 `init(選單名稱, 連結名稱清單)`，以原順序更新名稱並保留焦點。如果省略名稱清單，則會使用預設名稱。如果只有一個連結，則會使用清單中的第一個項目作為按鈕名稱。
- `unmount()` 會收起選單、移除節點與監聽器，可重複呼叫。
