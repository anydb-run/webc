# @webc.site/rx

面向函數式元件的輕量反應式原語庫，基於陣列回傳而非類別實例。

提供可變狀態容器 `val`、多來源派生值 `calc` 與副作用綁定 `bind`，全包僅 30 行且無外部依賴。

## 使用

示範來自 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js)：

```js
import { bind, calc, val } from '@webc.site/rx'

// 建立反應式值 [讀取函數, 寫入函數, 訂閱函數] 與派生計算值
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// 更新來源狀態，自動觸發派生重算與綁定回調
countSet(3)

// 清理副作用綁定與派生監聽
unBind()
stopCalc()
```

## 介面

### val

`val(init)` 建立狀態容器並回傳三元組 `[get, set, sub]`：

- `get()`：讀取目前狀態值
- `set(next)`：透過 `Object.is` 比較去重；值變更時通知全部訂閱者並回傳新值
- `sub(fn)`：註冊變更回調 `fn(cur)`，回傳取消訂閱函數 `() => boolean`

### calc

`calc(dep_li, fn)` 基於依賴來源陣列派生唯讀反應式值，回傳三元組 `[get, stop, sub]`：

- `dep_li`：依賴狀態清單，每項為 `[get, ..., sub]` 格式的反應式來源
- `fn(...values)`：接收各依賴目前值並計算派生結果的純函數
- `stop()`：一次性取消對所有上游依賴的訂閱，可在元件卸載時呼叫

### bind

`bind(src, fn)` 立即以目前值呼叫一次 `fn(src[0]())`，隨後訂閱後續變更。

回傳取消訂閱函數，與元件 `unmount()` 清理流程直接組合。
