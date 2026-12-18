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

- `hook(replay = false)` 返回 `[on, emit]`。同一个回调重复订阅时只注册一次。开启 `replay` 后，新订阅者会立即收到最近一次触发的参数
- `val(init)`：创建响应值并返回 `[get, set, sub]`，值不变时通过 `Object.is` 自动跳过通知
- `calc(dep_li, fn)`：根据依赖信号列表派生计算值，返回 `[get, unmount, sub]`
- `bind(src, fn)`：立即执行一次回调并订阅变化，返回取消订阅函数

## 可选回调的注册与注销

`setter(apply)` 为一个选项或一组一起替换的回调创建注册函数，例如 `let onError` 和 `const setOnError = setter((fn) => (onError = fn))`。调用 `setOnError(fn)` 返回本次注册的注销函数。重复设置同一个函数时，旧注销函数也不会清除新注册。`setOnError(null)` 清空回调。多参数注册时，`apply` 按原顺序接收所有参数，注销时整组清空。

## 单次调用的选项

`optionsNew(define, defaults)` 为每次调用创建独立选项。`define(update)` 返回一组具名设置方法，`update` 更新当前实例并返回它。用法见 [RPC 请求](https://webc.site/zh/ui/hix) 和 [Markdown 渲染](https://webc.site/zh/ui/markdown)。

## 跨标签页广播

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` 使用浏览器原生的 `BroadcastChannel`。`post(data)` 向同源同名频道的其他实例发送消息。本实例不接收自己发出的消息。`on(fn)` 返回解绑函数，`close()` 关闭频道。
