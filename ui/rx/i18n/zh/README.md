# 极简响应式值容器与派生订阅

零依赖纯函数响应式信号容器，提供状态容器、派生计算与副作用绑定。

## 使用示例

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## 导出接口

- `hook(replay = false)`：创建基于 `Set` 的模块化订阅总线 `[on, emit]`；开启 `replay` 时，后续订阅者会立即收到最近一次触发的参数
- `val(init)`：创建响应值并返回 `[get, set, sub]`，值不变时通过 `Object.is` 自动跳过通知
- `calc(dep_li, fn)`：根据依赖信号列表派生计算值，返回 `[get, unmount, sub]`
- `bind(src, fn)`：立即执行一次回调并订阅变化，返回取消订阅函数
