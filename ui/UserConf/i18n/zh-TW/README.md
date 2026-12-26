# 依需求組合帳號設定

使用 `init(load)` 建立設定頁面，並依照顯示順序 `push` 欄位。每個實例皆為獨立設定，未加入的欄位不會顯示。最小設定只需一個欄位。

```js
const settings = init(load).push(nameField(rename))
```

開啟設定頁面時，先顯示 `Load`，資料就緒後再顯示概覽。只有在開啟聯絡人清單時，才會載入選單與刪除確認視窗；載入期間顯示 `Load`。只有在進入編輯頁面時，才會載入對應的手機號碼輸入、驗證碼、密碼或圖片裁切元件。等候期間可以返回，延遲傳回的結果不會覆蓋目前頁面。

範例中的「已有頭像」切換開關是用來比較上傳與裁切兩種入口。關閉後再次開啟，會恢復上次儲存的頭像。此切換開關僅影響範例；實際整合時，顯示狀態由資料中的頭像位址決定。

## 組合欄位

`push(...field_li)` 會傳回相同的掛載函式，支援鏈式呼叫。在頁面開啟期間追加欄位時，原有的輸入內容與驗證碼倒數都會保留。

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` 是 [Auth](https://webc.site/zh/ui/Auth) 的 `init`。也可以直接呼叫 `const unmount = settings(dom, uid, onSaved, onBack)`。傳入 `onBack` 時，首頁會顯示返回按鈕。儲存成功後，會呼叫可選的 `onSaved`，通知外部重新載入帳號清單。離開頁面時呼叫 `unmount()`。

## 編輯方式

- 沒有頭像時會顯示「頭像」，點選文字或鉛筆圖示即可直接選圖。已有頭像時，點選圖片或鉛筆圖示會進入 [ImgCrop](https://webc.site/zh/ui/ImgCrop)，可以重新裁切或換圖。只有在儲存後才會更新頭像。
- 使用者名稱使用 [InlineEdit](https://webc.site/zh/ui/InlineEdit) 在原地編輯。按下 Enter 鍵儲存，按下 Esc 鍵取消。
- 密碼與聯絡方式在獨立頁面編輯。返回時會捨棄尚未送出的內容。設定首頁只會顯示主要電子信箱與主要手機號碼。

## 讀取資料

`load(uid, signal)` 傳回 `[使用者名稱, 電子信箱清單, 手機號碼清單, 頭像位址, 是否已設定密碼]`。每筆聯絡方式皆為 `[值, 是否為主要]`。每種聯絡方式都只有一個主要項目；空清單以 `[]` 表示，沒有頭像則以空字串表示。請勿傳回密碼。

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` 是開啟設定時所在那一列的用戶 ID，可能與目前帳號不同。後端應根據該 ID 檢查登入狀態與操作權限。載入失敗時可以重試；離開設定頁面後會取消載入，並忽略延遲傳回的結果。

## 儲存資料

回調可以直接傳回結果，也可以傳回 Promise。除上傳與傳送驗證碼外，儲存成功時傳回 `1`，拒絕時傳回 `0`；請求異常則直接拋出。失敗時會保留原有輸入。儲存期間禁止重複送出。視窗傳回結果或關閉後，已送出的操作仍會繼續執行；成功後仍會通知外部重新載入。

- `rename(uid, name)` 會儲存已去除首尾空白字元的使用者名稱，並對應到帳號清單中顯示的名稱。
- `upload(uid, file)` 接收裁切後的 512 × 512 PNG 檔案。成功時傳回可顯示的頭像位址，失敗時傳回空字串。可以使用 `avatarField(upload, renderAvatar)` 自訂頭像顯示方式，`renderAvatar(dom, url)` 會傳回解除掛載函式。頭像位址必須能被畫布讀取。如果顯示值是資源識別碼，可以再傳入第三個參數 `source(value, container)`，傳回可讀取的圖片位址。
- `avatarField(upload, renderAvatar, source, min_size)` 的第四個參數可用來指定原圖上的最小裁切邊長。預設以 2 倍比例顯示，保留 256 像素。使用預設渲染時，可以寫成 `avatarField(upload, undefined, undefined, 320)`。圖片解碼失敗或尺寸不足時無法儲存。
- `changePassword(uid, current, next)` 會修改密碼。首次設定密碼時，`current` 為空字串。介面會核對兩次新密碼，後端則會驗證目前密碼與新密碼。

## 多個電子信箱與手機號碼

兩類聯絡方式共用相同的操作機制。首次點選鉛筆圖示時會直接新增。已有記錄時，點選鉛筆圖示會進入管理清單，底部的加號按鈕可以用來新增更多記錄。每筆記錄都可以編輯。其他項目的選單可以設為主要項目或確認移除。要移除主要項目，必須先將另一筆設為主要項目。

- `send(uid, value, signal)` 會向新的電子信箱或手機號碼傳送驗證碼，並傳回重新傳送前的等候秒數。傳送失敗時會拋出異常。取消編輯時會中止傳送。手機號碼需包含國際區碼，例如 `+8613900000000`。
- `save(uid, previous, value, code)` 會驗證並新增或取代聯絡方式。新增時 `previous` 為空字串，第一筆會自動設為主要項目。取代時會保留原有的主要狀態。
- `primary(uid, value)` 會將指定的值設為該類型唯一的主要項目。原本的主要項目會保留為一般項目。
- `remove(uid, value)` 會移除非主要項目。

## 擴展

`settings.push(customField)` 可用來追加自訂元件。`customField(dom, uid, profile, onSaved, open)` 會收到掛載節點、用戶 ID、目前資料、重新載入回調以及開啟子頁面的函式。元件可以組合 [EditRow](https://webc.site/zh/ui/EditRow)，儲存成功後呼叫 `onSaved?.()`，並傳回解除掛載函式以釋放自身的監聽與資源。

呼叫 `open(view)` 即可進入子頁面。`view(body, setTitle, back)` 會在 `body` 內掛載內容，呼叫 `setTitle(text)` 可更新標題，並傳回解除掛載函式。儲存成功或取消時會呼叫 `back()`。多層頁面可以使用 `open(view, previous)` 指定如何重建上一頁；省略時會返回設定首頁。
