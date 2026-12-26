# 極簡響應式值容器與派生訂閱

零依賴純函數響應式訊號容器，提供狀態容器、衍生計算與副作用綁定。

## 使用範例

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## 匯出介面

- `hook(replay = false)` 會回傳 `[on, emit]`。同一個回調重複訂閱時只註冊一次。開啟 `replay` 後，新訂閱者會立即收到最近一次觸發的參數
- `val(init)`：建立響應值並回傳 `[get, set, sub]`，值不變時透過 `Object.is` 自動略過通知
- `calc(dep_li, fn)`：依據依賴信號列表派生計算值，回傳 `[get, unmount, sub]`
- `bind(src, fn)`：立即執行一次回調並訂閱變化，回傳取消訂閱函式

## 可選回調的註冊與取消註冊

`setter(apply)` 為一個選項或一組一併替換的回調建立註冊函式，例如 `let onError` 和 `const setOnError = setter((fn) => (onError = fn))`。呼叫 `setOnError(fn)` 會回傳本次註冊的取消註冊函式。重複設定同一個函式時，舊的取消註冊函式也不會清除新註冊。`setOnError(null)` 會清空回調。多參數註冊時，`apply` 會按原順序接收所有參數，取消註冊時則會整組清空。

## 單次呼叫的選項

`optionsNew(define, defaults)` 為每次呼叫建立獨立的選項。`define(update)` 會回傳一組具名設定方法，`update` 會更新目前實例並回傳它。用法請見 [Markdown 渲染](https://webc.site/zh/ui/markdown)。

## 跨標籤頁廣播

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` 使用瀏覽器的原生 `BroadcastChannel`。`post(data)` 會向同來源、同名稱頻道的其他實例傳送訊息。本實例不會接收自己發出的訊息。`on(fn)` 會回傳解除綁定函式，`close()` 會關閉頻道。
