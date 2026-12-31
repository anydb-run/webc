# 配置站点请求

WebC 站点启动时已接入错误提示。组件和站点加载器共用请求入口，无需单独安装提示组件。独立使用时可调用 `Toast/net.js` 的默认导出，卸载时调用它返回的清理函数。

## 资源请求

`netFetch(url, init?, accepts?)` 保留原始请求参数并返回 `Response`。网络异常会通知错误回调并原样抛出。意外的 HTTP 状态也会通知回调，调用方仍可读取响应。需要语言头时用 `langFetch`。两者都无需先配置服务地址。

```js
const res = await netFetch(url, { signal, credentials: 'omit' }, (status) => status === 404)
if (res.status === 404) return null
if (!res.ok) throw res
return netRead(res, res.json(), signal)
```

- 读取响应正文时用 `netRead(res, task, signal?)` 包装 `res.text()`、`res.json()` 等读取任务。连接中断时通知错误回调。主动中止和 JSON 语法错误只抛给调用方。
- 仅当调用方能处理该状态时才用 `accepts` 排除提示。若业务面板已自行处理网络异常和所有响应状态，用 `rawFetch(url, init?)` 复用传输函数，直接读取响应并自行提示。
- 动态导入失败时，当前视图调用 `netError(url, err)` 通知同一回调。组件不重复提示或重发请求。

## 服务地址与回调

- `init(url)` 接受完整的 HTTP 或 HTTPS 网址字符串。请求路径以单个 `/` 开头，例如 `apiUrl('/user')`。未配置网址时调用会报错。
- `setFetch(fn)` 注入传输函数 `(url, init) => Promise<Response>`。`langFetch` 在发送前补充语言头。
- `setOnError(fn)` 的回调接收去除查询参数和片段的地址，以及状态码或错误对象。主动中止不会触发错误回调。
- `init`、`setFetch` 和 `setOnError` 均返回注销函数。

## HTTP 接口返回值

`apiUrl(path)` 返回拼接后的完整网址字符串。以下请求函数都接收 `(path, init?)`，默认携带凭据和当前语言头。用 `await` 读取结果。

- `fReq` 返回原始 `Response`，可读取响应头或流。
- `fTxt` 返回正文字符串，空正文返回空字符串。
- `fJson` 返回解析后的 JSON 值，空正文返回 `undefined`，格式错误时抛出解析异常。
- `fBin` 返回 `Uint8Array`，适合读取验证码等二进制数据。
- `fRaw` 返回 `[status, bytes]`，分别为数字状态码和 `Uint8Array`。它自行处理 HTTP 状态，网络异常仍会触发错误回调并抛出。

前四个函数共用 `fReq` 的错误处理。网络请求失败时抛出原错误。HTTP 状态为 2xx、0、301 或 304 时返回响应，其他状态触发错误回调并抛出原始 `Response`。
