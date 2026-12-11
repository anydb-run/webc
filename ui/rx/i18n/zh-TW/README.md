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

- `hook(replay = false)`：建立一個基於 `Set` 的模組化訂閱匯流排 `[on, emit]`；當開啟 `replay` 時，後續訂閱者會立即收到最近一次觸發的參數
- `val(init)`：建立響應值並回傳 `[get, set, sub]`，值不變時透過 `Object.is` 自動略過通知
- `calc(dep_li, fn)`：依據依賴信號列表派生計算值，回傳 `[get, unmount, sub]`
- `bind(src, fn)`：立即執行一次回調並訂閱變化，回傳取消訂閱函式
