# 圓形頭像

執行 `webc add Avatar`。在帳號清單或個人資料中顯示頭像，圖片會以中心為基準裁切為圓形。

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` 會掛載圖片並傳回解除掛載函式。如果圖片旁邊已有暱稱，則省略替代文字。
- 沒有頭像網址時無需掛載。圖片載入失敗時，元件會自動移除，不會顯示首字、佔位圖或損毀圖片。
- 靜態頭像可使用命名導出的 `avatarClass(dom, cls, alt?)`。為 `.Avatar.Sunset` 設定 `background-image: url('./svg/sunset.svg')`，再呼叫 `avatarClass(host, 'Sunset', 'Mira')` 即可。傳回值同樣是解除掛載函式。
- 預設直徑為 40 像素，可在容器上設定 `--avatar-size` 調整大小。離開頁面時請呼叫 `unmount()`。

[Auth](https://webc.site/zh/ui/Auth) 使用帳號清單中的選填頭像網址。頭像位於帳號列的結尾。已登出帳號的頭像會套用灰階濾鏡，其他帳號則維持原色。
