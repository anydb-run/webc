# 配置站点请求

只发 HTTP 请求时，运行 `webc add net`，用 `init(url)` 配置站点。需要 RPC 时，全站入口调用一次 [api 的 init(url)](https://webc.site/zh/ui/api)。网址、传输函数和 HTTP 错误回调由 `ui/net` 管理。

```js
import { init } from './ui/api/_.js'
import { setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'
import { setOnTimeout } from './ui/hix/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err)),
  offTimeout = setOnTimeout(() => toastErr('请求超时'))
```

- [验证码适配器](https://webc.site/zh/ui/Captcha.hix) 和 [登录适配器](https://webc.site/zh/ui/Auth.hix) 由全站入口自动注册。切换站点前调用 `unset()` 关闭弹窗，清理验证码、网址和传输绑定。示例中单独注册的回调由调用方分别用 `offError()`、`offTimeout()` 注销。
- `init(url)` 只接受完整的 HTTP 或 HTTPS 网址字符串。各请求只传以单个 `/` 开头的路径，例如 `apiUrl('/user')`。未配置网址时调用会报错。
- `setFetch(fn)` 注入自定义传输函数 `(url, init) => Promise<Response>`。`langFetch` 在发送前补充语言头。站点用 hix 的 `setFetch(langFetch)` 让 RPC 共用这条发送路径。
- `setOnError(fn)` 的回调接收 HTTP 请求地址和状态码或错误对象。无需返回值。主动中止不触发错误回调。RPC 状态用对应的 `setOnXxx(fn)` 监听。
- 默认在 RPC 返回 `NeedSignin` 时打开登录框。并发请求共用一个弹窗，原请求仍返回状态错误，由应用决定是否重试。

## 默认配置

`net/default.js` 接收完整网址，返回 `[langFetch, offHttp]`。第一项交给 RPC 共用，第二项用于注销。只需要 HTTP 时直接调用 `net/_.js` 导出的 `init(url)`。

## HTTP 接口返回值

`apiUrl(path)` 返回拼接后的完整网址字符串。以下请求函数都接收 `(path, init?)`，默认携带凭据和当前语言头。用 `await` 读取结果。

- `fReq` 返回原始 `Response`，可读取响应头或流。
- `fTxt` 返回正文字符串，空正文返回空字符串。
- `fJson` 返回解析后的 JSON 值，空正文返回 `undefined`，格式错误时抛出解析异常。
- `fBin` 返回 `Uint8Array`，适合读取验证码等二进制数据。
- `fRaw` 返回 `[status, bytes]`，分别为数字状态码和 `Uint8Array`。它跳过统一的 HTTP 状态检查和错误回调，网络异常直接抛出。

前四个函数共用 `fReq` 的错误处理。网络请求失败时抛出原错误。HTTP 状态为 2xx、0、301 或 304 时返回响应，其他状态触发错误回调并抛出原始 `Response`。
