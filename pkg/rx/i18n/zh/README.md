# @webc.site/rx

面向函数式组件的轻量响应式原语库，基于数组返回而非类实例。

提供可变状态容器 `val`、多源派生值 `calc` 与副作用绑定 `bind`，全包仅 30 行且无外部依赖。

## 使用

演示来自 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js)：

```js
import { bind, calc, val } from '@webc.site/rx'

// 创建响应式值 [读取函数, 写入函数, 订阅函数] 与派生计算值
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// 更新源状态，自动触发派生重算与绑定回调
countSet(3)

// 清理副作用绑定与派生监听
unBind()
stopCalc()
```

## 接口

### val

`val(init)` 创建状态容器并返回三元组 `[get, set, sub]`：

- `get()`：读取当前状态值
- `set(next)`：通过 `Object.is` 比较去重；值变更时通知全部订阅者并返回新值
- `sub(fn)`：注册变更回调 `fn(cur)`，返回取消订阅函数 `() => boolean`

### calc

`calc(dep_li, fn)` 基于依赖源数组派生只读响应式值，返回三元组 `[get, stop, sub]`：

- `dep_li`：依赖状态列表，每项为 `[get, ..., sub]` 格式的响应式源
- `fn(...values)`：接收各依赖当前值并计算派生结果的纯函数
- `stop()`：一次性取消对所有上游依赖的订阅，可在组件卸载时调用

### bind

`bind(src, fn)` 立即以当前值调用一次 `fn(src[0]())`，随后订阅后续变更。

返回取消订阅函数，与组件 `unmount()` 清理流程直接组合。
