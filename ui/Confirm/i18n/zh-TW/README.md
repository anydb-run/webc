# 等待使用者確認後再執行操作

適用於重新整理金鑰、刪除記錄等需要再次確認的操作。點擊確認會回傳 `true`；取消、按下 Esc、點擊遮罩或下方的關閉按鈕都會回傳 `false`。彈窗關閉並恢復原本焦點後，呼叫方再決定是否發起請求。

```js
if (await Confirm('重新整理金鑰？')) await refresh()
```

## 依照操作命名按鈕

```js
const accepted = await Confirm(
  '刪除金鑰？',
  '刪除後無法恢復，關聯的應用將會失去存取權限。',
  '刪除金鑰',
  '保留'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` 會回傳 `Promise<boolean>`。標題為必填項目，說明預設隱藏，按鈕預設顯示「確認」和「取消」。
- 所有文字皆以純文字顯示。開啟時焦點會放在取消按鈕上，按下 Tab 鍵切換按鈕，按下 Enter 鍵或空白鍵執行目前操作。
- 每次呼叫都會獨立等待。若疊加開啟，按下 Esc 只會取消最上層的視窗。

## 更新文字與提前關閉

```js
const [result, init, close] = confirmOpen('刪除金鑰？')
init('刪除金鑰？', '刪除後無法恢復。', '刪除', '保留')
```

- 在頁面的 `$i18n` 回調中呼叫 `init(title, detail?, accept?, cancel?)`，即可原地更新文字並保留焦點。預設按鈕文字會隨語言自動更新。
- 頁面卸載時呼叫 `close()`，只會取消本次確認；重複呼叫不會產生影響。`await result` 的回傳值與 `await Confirm(...)` 相同。
- 自訂 [Box](https://webc.site/zh/ui/Box) 佈局時，`confirmMount(card, done)` 會回傳 `[init, unmount]`。點擊按鈕會呼叫 `done(true)` 或 `done(false)`，由外層管理關閉與卸載。
