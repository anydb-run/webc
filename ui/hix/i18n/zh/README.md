# hix 二进制 RPC 客户端

用纯 JS 调用 [hix](https://crates.io/crates/hix) 后端，支持自动合批、流式响应、取消和状态监听。单独安装不依赖界面或样式。

## 生成调用代码

在项目根目录运行以下命令。示例假设前端组件放在 `src/ui`，Rust 接口在 `src/api/todo.rs`。

```sh
webc add hix -o src/ui
bun i
higen -j src/ui
```

生成的 `src/ui/Todo.hix/api.js` 从 `../hix/_.js` 按需导入请求函数。`api.d.ts` 提供参数和返回值类型。要把后端接入做成可安装组件，在同目录的 `_.js` 里导入 `./api.js`，将函数注册给 `Todo`。仅安装 `Todo` 时不会引入后端代码。

## 初始化与调用

应用默认使用 [api 的 init(url)](https://webc.site/zh/ui/api) 接入 HTTP、RPC、图形验证码和登录。`hix/default.js` 接收 `(url, send)` 并返回注销函数，`send` 由 `net/default.js` 提供。下面是仅安装 RPC 的用法。

在 `src` 下的入口配置一次网址，确保生成代码和初始化导入同一份 `hix/_.js`。

```js
import { init, reqOptions } from './ui/hix/_.js'
import { list } from './ui/Todo.hix/api.js'

const unset = init('https://api.example.com/v1'),
  ac = new AbortController(),
  rows = await list(reqOptions().setSignal(ac.signal))
```

- `setFetch(fn)` 注入传输函数，`fn(url, init)` 返回 `Promise<Response>`。同时使用 HTTP 和 RPC 时，在[全站入口](https://webc.site/zh/ui/api)统一配置网址，并注入 HTTP 模块的 `langFetch`。
- `setBatchLimit(n)` 和 `setBatchBytes(n)` 分别限制每批调用数量和字节数。
- `setSignin(authOpen)` 注册登录弹窗。默认绑定见 [Auth.hix](https://webc.site/zh/ui/Auth.hix)。
- 安装 [Captcha.hix](https://webc.site/zh/ui/Captcha.hix) 可自动处理验证码。自定义界面用 `setCaptcha(fn)` 注册处理器。
- 每次注册返回独立的注销函数。切换站点时调用对应的注销函数，如上例的 `unset()`。

## 调用结果与回调

- `req`、`reqCap` 返回 Promise。`await` 得到解码后的业务值，无返回数据的接口得到 `undefined`。具体类型见生成的 `api.d.ts`。
- `stream`、`streamCap` 返回异步生成器。用 `for await` 逐项读取业务值，流结束时停止迭代。普通调用和流式调用遇到业务错误都会抛出解码后的错误值。
- `setSignin(open)` 在需要登录时调用 `open()`。默认弹窗成功返回 `[uid, name]`，关闭返回 `false`。RPC 等待弹窗结束以合并并发提示，原请求仍抛出 `NeedSignin` 状态错误。
- `setCaptcha(solve)` 调用 `solve(challenge, signal, submit)`。`challenge` 是题目的 `Uint8Array`，空数组表示需要取题。处理器应等待验证结束，返回值不作为业务结果。验证尚未完成就结束处理时，原请求以 `AbortError` 结束。
- `await submit(answer)` 接收非空答案字节。返回 `true` 表示无需继续验证，返回 `Uint8Array` 表示继续答题。业务结果由原调用返回。完整流程见 [Captcha.hix](https://webc.site/zh/ui/Captcha.hix)。

## 调用选项

普通调用和流式调用的最后一个可选参数都接收 `reqOptions()` 创建的独立选项。可以链式调用，例如 `reqOptions().setSignal(ac.signal).setHeaders(header_li)`。同源相对路径用 `init('')` 初始化。

- `setSignal(signal)` 传入 `AbortSignal`，调用 `ac.abort()` 取消。
- `setHeaders(header_li)` 传入请求头列表，每项为 `[名称, 值]`。
- `setExtras(extra_li)` 传入扩展列表，每项为 `[类型编号, Uint8Array]`。同一请求内的编号不能重复。验证码重试只更新 `EXTRA_CAPTCHA_ANSWER`，其余扩展保留。

## 状态监听

框架拒绝请求时，监听函数接收 `(payload, err)`。`payload` 是响应字节，`err` 是调用方收到的同一个错误。监听回调无需返回值。`statusOf(err)` 返回 `[state, payload]`，错误没有框架状态时返回 `undefined`。每个状态单独注册，返回的函数可注销这次监听。

```js
import { setOnTimeout, setOnRateLimit } from './ui/hix/_.js'

const offTimeout = setOnTimeout(showTimeout),
  offRateLimit = setOnRateLimit(showRateLimit)
```

- 登录、权限与验证码用 `setOnNeedSignin`、`setOnNoPermission` 和 `setOnCaptcha`。验证码处理器接管的重试由 `setCaptcha` 负责，未处理的验证码状态才进入错误监听。
- 超时、限流和合批超限用 `setOnTimeout`、`setOnRateLimit` 和 `setOnBatchLimit`。
- 方法缺失、参数错误、服务内部错误和中间件错误用 `setOnMissFunc`、`setOnArgsInvalid`、`setOnInternal` 和 `setOnMiddlewareErr`。
- `setOnOk`、`setOnStreamItem`、`setOnStreamEnd`、`setOnErr` 只在对应帧被当作框架错误处理时触发。正常返回值由 `await` 读取，流数据由 `for await` 读取，业务错误直接抛出解码后的值。
