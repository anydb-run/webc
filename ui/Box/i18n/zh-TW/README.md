# 模態彈出框（支援遮罩、關閉按鈕與 Esc 關閉）

彈窗會置中顯示，卡片內容可自訂。點擊卡片下方的圓形關閉按鈕或遮罩即可關閉。疊加多個彈窗時，按下 `Esc` 僅關閉最上層。

## 內嵌卡片

呼叫 `boxCard(cls?)` 建立與彈窗共用外觀的卡片。使用 `$add(dom, card)` 插入頁面，內容由呼叫方掛載。內嵌卡片沒有遮罩、關閉按鈕和鍵盤監聽，適合表單預覽。

## 已綁定的彈窗

- [Confirm](https://webc.site/zh/ui/Confirm) 透過 `await Confirm(標題, 說明)` 等待使用者確認。
- [BoxMd](https://webc.site/zh/ui/BoxMd) 透過 `await BoxMd(url)` 顯示 Markdown 文件。
- [Auth](https://webc.site/zh/ui/Auth) 初始化帳號管理並依需求註冊登入方式後，直接呼叫 `await authOpen()`。
- [Captcha](https://webc.site/zh/ui/Captcha) 使用 `const [, open] = init(load, submit)`，然後呼叫 `await open()`。
- [I18n](https://webc.site/zh/ui/I18n) 和 [Search](https://webc.site/zh/ui/Search) 分別提供 `i18nOpen` 和 `searchOpen`，呼叫後傳回手動關閉函式。

## 等待使用者操作

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = '確認'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` 呼叫 `done()` 表示通過，傳回 `true`。遮罩、關閉按鈕、Esc 或中斷訊號都傳回 `false`。關閉時會先卸載內容、恢復原焦點，再結束等待。

## 管理彈窗和結果

- `boxDialog(render, cls, dom?)` 傳回 `[result, close]`。呼叫 `done(value)` 完成並傳回業務結果，呼叫 `close()` 關閉時 `await result` 得到 `false`。
- `boxScope(dialog)` 傳回 `[open, dismiss]`。`await open(...args)` 等待結果。在所屬頁面卸載時呼叫 `dismiss()` 僅關閉本頁面開啟的彈窗，已提交的業務操作會繼續執行。

## 自行控制關閉

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, '提示內容')
  $add(card, title)
  return () => {}
})
```

## 參數說明

- 預設匯出 `Box(render, dom?, cls?, onClose?, closable?)`，傳回手動關閉函式 `close()`。
- `render(card, boxClose)`：掛載彈窗內容並可回傳清理閉包
- `dom`：掛載目標容器，預設使用 `$root()`
- `cls`：附加至根節點 `.Box` 的額外類別名稱（如 `Wide` 寬彈窗）
- `onClose`：彈窗關閉後的通知回調
- `closable`：是否允許遮罩、關閉按鈕及 `Esc` 關閉，預設為 `true`
