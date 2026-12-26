# 配置站点请求

运行 `webc add net` 安装组件，用 `init(url)` 配置站点请求地址。

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` 接受完整的 HTTP 或 HTTPS 网址字符串。请求路径以单个 `/` 开头，例如 `apiUrl('/user')`。未配置网址时调用会报错。
- `setFetch(fn)` 注入传输函数 `(url, init) => Promise<Response>`。`langFetch` 在发送前补充语言头。
- `setOnError(fn)` 的回调接收请求地址和状态码或错误对象。主动中止不会触发错误回调。
- 离开站点时调用 `offError()` 注销回调，调用 `unset()` 解除网址绑定。

## HTTP 接口返回值

`apiUrl(path)` 返回拼接后的完整网址字符串。以下请求函数都接收 `(path, init?)`，默认携带凭据和当前语言头。用 `await` 读取结果。

- `fReq` 返回原始 `Response`，可读取响应头或流。
- `fTxt` 返回正文字符串，空正文返回空字符串。
- `fJson` 返回解析后的 JSON 值，空正文返回 `undefined`，格式错误时抛出解析异常。
- `fBin` 返回 `Uint8Array`，适合读取验证码等二进制数据。
- `fRaw` 返回 `[status, bytes]`，分别为数字状态码和 `Uint8Array`。它跳过统一的 HTTP 状态检查和错误回调，网络异常直接抛出。

前四个函数共用 `fReq` 的错误处理。网络请求失败时抛出原错误。HTTP 状态为 2xx、0、301 或 304 时返回响应，其他状态触发错误回调并抛出原始 `Response`。
