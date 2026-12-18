# 登入、註冊與多帳號切換

執行 `webc add Auth`，如需內建設定頁面，再執行 `webc add UserConf`。先綁定帳號管理介面，再選擇開放哪些登入方式。信箱、手機密碼、簡訊和第三方授權都可以獨立啟用。

帳號狀態可以獨立訂閱。開啟登入選單或掛載內嵌視圖時，才載入表單和帳號清單；等候時顯示 `Load`。關閉彈出視窗後，延遲到達的模組不會掛載。

## 初始化帳號管理

`init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` 的前五個參數是由應用程式提供的函式。範例中的 `initSettings` 是 [UserConf](https://webc.site/zh/ui/UserConf) 的 `init`。第六個參數是設定頁面的掛載函式，省略時會隱藏設定入口。第七個參數是使用者協議的 Markdown 位址。僅需協議時，第六個位置傳入 `undefined` 即可。

```js
const settings = initSettings(loadProfile).push(nameField(rename)),
  offAccounts = init(
    accountLi,
    switchAccount,
    signout,
    signoutAll,
    forget,
    settings,
    '/legal/$LANG/terms.md'
  ),
  offEmail = setEmail(loginEmail),
  offWatch = onAuth(renderUser, showError),
  user = await authOpen()

if (user) {
  const [, name] = user
  showName(name)
}
```

## 帳號設定

目前帳號和其他已登入帳號的操作選單都可以顯示「設定」。點擊後會在同一個彈出層開啟所選帳號的資料，並保留目前的登入身分。左上角返回列表，下方的關閉按鈕會結束彈出視窗。已登出的帳號沒有設定入口。

`settings(dom, uid, refresh, onBack)` 會根據使用者 ID 掛載並傳回解除安裝函式。自訂設定頁面呼叫 `onBack()` 即可返回帳號清單。資料儲存成功後，呼叫 `refresh()` 更新帳號清單。使用 [UserConf](https://webc.site/zh/ui/UserConf) 時，可以依序新增頭像、使用者名稱、多個信箱、多個手機號碼、密碼和自訂欄位。範例中使用驗證碼 `123456`，原密碼為 `demo`。變更只會保留在目前頁面。

## 登入成功會傳回什麼

信箱密碼、手機密碼、簡訊驗證碼和第三方登入成功後，都會傳回 `[uid, name]`。註冊並登入、切換帳號時也會傳回這兩個值。`uid` 是由伺服器端分配的正整數使用者 ID，`name` 是暱稱字串。介面上會顯示暱稱，而帳號操作一律使用 `uid`。

- `loginEmail(email, password)` 成功後傳回 `[1, 'Mira']`。
- `loginPhone(phone, password)` 和 `loginSms(phone, code)` 登入同一個帳號時，都會傳回 `[4, 'Noah']`。
- `authorize(type_id, uid)` 透過微信授權成功時，例如會傳回 `[1042, '林夏']`。

以上是範例資料。所有後端回調都可以直接傳回結果，也可以傳回可解析為該結果的 Promise。登入成功時，伺服器端應該已經建立會話；下一次呼叫 `accountLi()` 查詢時，可以讀取到相同的 `uid` 和 `name`，且該列的狀態為 `CURRENT`。

## 帳號清單會傳回什麼

`accountLi()` 傳回帳號列組成的陣列，每列的格式為 `[uid, name, state, method, account?, avatar?]`。沒有記錄時傳回 `[]`。查詢失敗時會拋出錯誤，介面上會提供重試的選項。

```js
const rows = [
  [1042, '林夏', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` 和 `name` 與登入結果一致。每個使用者佔一列。當同一個手機號碼從密碼登入改為簡訊登入時，會更新原列的 `method`。
- `state` 表示帳號狀態。`CURRENT`（2）是目前帳號，`SIGNIN`（1）是其他已登入帳號，`EXITED`（0）是已登出帳號。最多只能有一列是目前帳號。
- `method` 是登入方式的數字編號。信箱為 `EMAIL`（1），手機密碼為 `PHONE`（5），簡訊為 `SMS`（4）。第三方登入則直接填入 `setProvider` 中的平台 ID。
- `account` 是信箱或手機號碼字串，供清單顯示和重新登入時自動填入。手機號碼會保留區碼和開頭的零。當帳號與暱稱相同時，只會顯示一次。
- `avatar` 是選填的[頭像](https://webc.site/zh/ui/Avatar)圖片位址。第三方帳號若有頭像，第五欄位應填入空字串；若沒有頭像，則可以直接在第四欄位結束。未傳入位址或載入失敗時，不會顯示頭像、暱稱首字或佔位圖。頭像位於列尾，已登出帳號的頭像會以灰色顯示。

例如 `[1042, '林夏', CURRENT, 15]` 中，`1042` 代表使用者，`15` 代表微信。後端只傳回平台 ID，清單和登入按鈕共用 `setProvider` 中的平台名稱；中文顯示「微信」，英文顯示「WeChat」。介面上不會顯示使用者 ID 或平台 ID。

## 切換、登出與移除

- `switchAccount(uid)` 會切換到已登入帳號，或進入目前帳號；成功後傳回 `[uid, name]`。
- `signout(uid)` 會登出一個帳號；成功後傳回 `ACCEPTED`，並保留該列，同時將狀態改為 `EXITED`。
- `signoutAll()` 會登出本機的所有帳號；成功後傳回 `ACCEPTED`，並保留所有記錄。
- `forget(uid)` 會從伺服器端移除本機清單中已登出帳號的顯示記錄；成功後傳回 `ACCEPTED`。使用者仍然可以重新登入。

`ACCEPTED` 的值為 `1`。若上述操作被拒絕，會傳回 `REJECTED`（0）；請求異常時會拋出錯誤。操作期間，按鈕原位會顯示 [Load](https://webc.site/zh/ui/Load) 動畫。成功後會重新查詢清單，失敗時允許重試。

關閉彈出視窗只會結束介面的等候。已提交的登入、註冊、重設密碼、切換、登出和移除操作會繼續執行。會話變更成功後，Auth 會重新載入仍在訂閱的帳號清單，並通知其他標籤頁。只有傳送驗證碼的 `send` 回調會接收 `AbortSignal`。

## 依需啟用登入方式

每個渠道一次設定。登入驗證失敗時回傳 `REJECTED`（0），帳號未註冊時回傳 `NOT_REGISTERED`（-1），請求異常時拋出錯誤。常數均從 `./ui/Auth/_.js` 匯入。

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` 啟用信箱密碼登入。
- `setSms(loginSms, loginPhone, send, reset?, signup?)` 統一設定簡訊與手機密碼登入。
- 僅使用手機密碼時可呼叫 `setSms(undefined, loginPhone)`。僅使用簡訊時可呼叫 `setSms(loginSms, undefined, sendSms)`。登入頁面使用 [TabLine](https://webc.site/zh/ui/TabLine) 切換渠道。兩種手機登入方式都啟用時，透過「手機登入」旁邊的 [DropChoice](https://webc.site/zh/ui/DropChoice) 切換。標題保持不變，箭頭標示目前的使用方式。保留手機號碼，清空密碼與驗證碼。
- 再次設定會取代整個渠道。分別呼叫 `offEmail()`、`offSms()` 或 `offProvider()` 即可取消註冊整組回調。

## 手機區號

手機密碼登入、簡訊登入、註冊與重設密碼共用 [InputPhone](https://webc.site/zh/ui/InputPhone)。可以輸入區號、地區名稱或兩位地區代碼進行篩選，也可以在手機號碼欄位貼上完整號碼。切換登入方式或介面語言時會保留已填寫的號碼與區號。

Auth 會呼叫 `setName('auth')`，將最近輸入的手機號碼、區號與地區儲存在本機 localStorage 的 `webc:phone:auth` 中。同源標籤頁之間會同步，但不會儲存密碼與驗證碼。重新登入指定帳號時會優先回填該帳號。沒有記錄時，會根據目前介面語言推斷預設區號。清空手機號碼後仍會保留區號。共用設備上的其他人也能看到已儲存的號碼。

所有手機回調接收的都是包含加號與區號的字串。例如選擇 +86 並填寫 `13800000000`，發送時會呼叫 `sendSms(SMS, '+8613800000000', signal)`，驗證時會呼叫 `loginSms('+8613800000000', '123456')`。帳號清單也會以該格式回填。切換區號後會清空驗證碼；切回原本的號碼時可繼續原本的重發倒數。

## 註冊與重設密碼

信箱與手機共用以下回調格式。`account` 是目前渠道的信箱或手機號碼，`code` 是保留前導零的驗證碼字串。驗證失敗時回傳 `REJECTED`，請求異常時拋出錯誤。

- `send(kind, account, signal)` 成功時回傳距離下次允許發送所需的秒數。示範預設回傳 `60`，正式接入時以伺服器回傳的秒數為準。`kind` 為簡訊登入 `SMS`（4）、註冊 `SIGNUP`（2）或重設密碼 `RESET`（3）。[InputCode](https://webc.site/zh/ui/InputCode) 依用途、渠道與帳號分別計時；發送期間與倒數期間會停用發送按鈕。
- `reset(account, newPassword, code)` 成功時回傳 `ACCEPTED`。該渠道需要同時設定發送驗證碼與密碼登入。成功後會回到該渠道的密碼登入頁面。
- `signup(account, name, password, code)` 會註冊並登入，成功時回傳 `[uid, name]`。該渠道需要同時設定發送驗證碼。登入時回傳 `NOT_REGISTERED` 可進入註冊流程。僅啟用註冊時，可呼叫 `setEmail(loginEmail, send, undefined, signup)`。
- 點擊註冊或重設密碼時，會依本次操作可用的渠道決定入口。兩種都支援時先選擇手機號碼或信箱；只有一種時直接填寫；沒有可用渠道時隱藏入口。返回選擇頁面後會分別保留信箱與手機號碼。密碼欄位複用 [InputPassword](https://webc.site/zh/ui/InputPassword)。
- 提供 `agreementUrl` 時，註冊按鈕下方會顯示《使用者協議》。點擊後會透過 [BoxMd](https://webc.site/zh/ui/BoxMd) 開啟文件，網址中的 `$LANG` 會取代為目前的語言。關閉協議後會保留原表單與驗證碼倒數。省略網址時會隱藏整行。

## 第三方登入

`setProvider(authorize, provider_li)` 會依清單順序顯示平台。授權回調為 `authorize(type_id, uid)`。

- 點擊平台按鈕時 `uid` 為 `0`。從已登出的帳號重新授權時，會傳入該行的數字使用者 ID，以便區分同一平台上的多個帳號。
- 授權成功時回傳 `[uid, name]`。例如使用者「林夏」透過微信登入後，主行會顯示「林夏」，次行會顯示「微信」。
- 使用者取消授權時，直接 `return` 或回傳 `null`。彈出視窗會維持原頁面、已填寫的內容與原本的提示，可以重新嘗試。只有明確回傳 `NOT_REGISTERED` 時，才會依設定進入註冊流程。
- 平台的類型 ID 需與伺服器端帳號記錄中的 `method` 一致，使用互不重複且避開 `1` 至 `5` 的正整數。

```js
const offProvider = setProvider(authorize, [
  ['公司帳號', 'CompanyLogin', 21],
  ['合作夥伴', 'PartnerLogin', 22]
])
```

每行為 `[顯示名稱, CSS 類別名稱, 類型 ID]`。圖示使用 SVG 背景圖。相同的類別名稱會同時套用於 [DropBar](https://webc.site/zh/ui/DropBar) 行內按鈕與 [DropGrid](https://webc.site/zh/ui/DropGrid) 彈出面板。

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` 提供九個平台的示例列表並導入配套樣式。可以按業務選擇、排序和修改類型 ID。完全自訂時只需導入 `setProvider` 並提供自己的樣式。

## 會話與同步

- `onAuth(renderUser, showError?)` 首次訂閱時查詢帳號，隨後將目前使用者 ID 和列表傳給 `renderUser(uid, rows)`。沒有目前帳號時 ID 為 `0`。查詢失敗只調用 `showError(error)`。兩個回調均無需回傳值。
- `setBroadcast('app:auth')` 啟用同源分頁同步。頻道只傳送刷新通知，各頁面自行查詢帳號。應用在其他地方修改會話後調用 `await authRefresh()`。它等待本次刷新完成，列表透過 `onAuth` 交付。
- `init`、`onAuth` 和每個 `setXxx` 都回傳獨立清理函數。離開頁面時調用 `offWatch()` 取消訂閱。切換應用時調用 `offAccounts()`、`offEmail()` 等釋放配置。
- 需要隔絕的登入實例時使用命名匯出 `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`。`methods(channel)` 回傳該管道的回調陣列，`providerLi()` 回傳 `[授權函數, 平台列表]`，`renderAvatar` 渲染帳號頭像，`phone_name` 是手機號草稿名稱。回傳獨立實例的 `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]`，模組預設匯出與 `setEmail`、`setSms`、`setProvider` 共用應用層級實例。

## 彈窗與內嵌

`authOpen(dom?)` 已綁定 [Box](https://webc.site/zh/ui/Box)，預設掛載到頁面根節點。登入或切換成功回傳 `[uid, name]`，關閉、取消或尚未初始化時回傳 `false`。關閉後恢復焦點。需要在頁面卸載時手動關閉彈窗，可調用 `const [result, close] = authDialog(dom)`，用 `await result` 取得相同結果。

內嵌時使用預設匯出 `Auth`。調用 `const unmount = Auth(dom, onDone)` 掛載，成功時執行可選回調 `onDone([uid, name])`。離開頁面調用 `unmount()`。

## 請求需要登入時自動彈出

執行 `webc add api` 並在應用入口執行 [init(url)](https://webc.site/zh/ui/api)。預設配置透過 [Auth.hix](https://webc.site/zh/ui/Auth.hix) 處理 `NeedSignin`。並發請求共用一個彈窗，各請求保留原錯誤。登入後由業務決定是否重試。只使用獨立登入框時無需配置 RPC。

將產成的登入 RPC 綁定到帳戶介面時保留原始回傳值。登入介面應允許訪客調用。

```js
setEmail(loginRpc)
```

## 示範帳號與密碼

示範不連接真實服務，請勿輸入真實密碼。點擊「重設示範」還原初始帳號。

- Mira · `mira@example.com` · 密碼 `demo` · 目前帳號
- Kai · `kai@example.com` · 密碼 `demo` · 已登入，點擊即可切換
- Alex · `demo@example.com` · 密碼 `demo` · 已登出，點擊可重新登入
- 在郵箱登入頁輸入 `new@example.com` 和任意示範密碼，提交後選擇「透過郵箱註冊」，郵箱已填好，暱稱和密碼自訂。手機登入請選擇 +86 並輸入 `13800000000`，密碼 `demo`，也可切換到簡訊登入。註冊、重設密碼和簡訊登入的示範驗證碼都是 `123456`。發送期間只顯示 Load 動畫，發送期間和 60 秒重發倒數計時內停用發送按鈕。發送成功後，按鈕內顯示「驗證碼已發送」和剩餘秒數，輸入框可以繼續填寫。
- 第三方帳號登入提供 Google、Apple、GitHub、Microsoft、微信、Telegram、Discord、GitLab 和 Facebook。點擊下拉箭頭體驗更多登入方式。微信示範使用者為「林夏」。切換語言只改變平台顯示名稱。所有授權均為本地模擬。

## 多分頁同步

在同一瀏覽器打開兩個示範頁，分別打開帳號列表。在第一頁切換到 Kai，第二頁的目前帳號會同步置頂。再試試登出或移除帳號。正在填寫的登入、註冊表單會保留輸入。

示範用同源本機儲存模擬後台，帳號列表只共享數字 ID、登入狀態和登入方式。手機號單獨使用 `webc:phone:auth-demo`，點擊「重設示範」可清空。暱稱和密碼僅儲存在目前頁記憶體中，其他頁面將自建帳號顯示為「示範使用者」。正式接入時用 `setBroadcast` 配置廣播頻道。

## 登入與帳號管理

- 目前帳號始終排在第一位。點擊帳號列或向右箭頭進入該帳號。點擊已登出帳號可重新登入。
- 桌面端懸停或用鍵盤聚焦帳號列時，頭像原位顯示操作按鈕。觸控裝置上操作按鈕始終可見。點擊帳號右側的下拉三角，選擇「登出」即可登出該帳號。點擊垃圾桶可移除已登出帳號的顯示記錄。
- 列表下方右側的「全部登出」會登出本機所有帳號，保留記錄。全部登出後，只顯示「新增帳號」。
- 帳號較多時，列表最多佔視口高度的 40%，可用滾輪、觸控或拖曳捲動條瀏覽。
- 點擊左側的「新增帳號」進入登入表單，點擊左上角的返回箭頭回到帳號列表。註冊或重設有兩種方式時，表單的返回箭頭會先回到選擇頁，再返回原登入方式。簡訊登入轉註冊後返回會保留手機號，清空驗證碼。
- 第三方登入按鈕按可用寬度排成一行。空間不足時，點擊「更多登入方式」展開圖示面板，用方向鍵選擇平台，按 Enter 登入。
- 信箱登入和手機登入可以切換。切換時保留信箱與手機號，清空密碼與驗證碼。重設密碼成功後回到對應管道的密碼登入。
