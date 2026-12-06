# 極簡響應式值容器與派生訂閱

零依賴純函式響應式信號容器，相容 Web 與 Lynx 雙端，提供狀態容器、派生計算與副作用綁定。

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

- `val(init)`：建立響應值並回傳 `[get, set, sub]`，值不變時透過 `Object.is` 自動略過通知
- `calc(dep_li, fn)`：依據依賴信號列表派生計算值，回傳 `[get, unmount, sub]`
- `bind(src, fn)`：立即執行一次回調並訂閱變化，回傳取消訂閱函式
