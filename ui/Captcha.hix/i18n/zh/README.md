# 为 hix 请求接入验证码

[hix](https://crates.io/crates/hix) 的 Rust 后端使用 [hix_captcha](https://crates.io/crates/hix_captcha) 处理验证码请求，通过 [captcha_verify](https://crates.io/crates/captcha_verify) 出题和校验。前端运行 `webc add Captcha.hix`，会同时安装验证码组件和网络依赖。

## 本地演示

在 Hix 仓库的 `demo` 目录执行 `./build.sh`，再运行 `PORT=18762 ./target/debug/hix_demo`。本页的交互演示通过 `POST /captcha` 获取真实题目，显示题图尺寸和 WebP 大小。点满后调用 `todo.verify`，由 Rust 核验。答错会收到新的题目，待办数据保持不变。

只想在浏览器内体验时，打开 [Captcha](https://webc.site/zh/ui/Captcha) 的离线演示。

## 全站默认配置

运行 `webc add api` 后调用 [init(url)](https://webc.site/zh/ui/api)。`ui/Captcha.hix/default.js` 已绑定验证码弹窗。它只负责配置取题函数，答案由适配器交回原 RPC。

需要验证的请求依次排队。轮到当前请求时才打开弹窗并加载验证码组件，期间显示 `Load`。取消请求或注销站点后，不会挂载已失效的验证码。

## 单独启用验证码

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## 自定义取题

编辑 `ui/Captcha.hix/default.js`。`init(fetchChallenge)` 注册取题函数，返回注销函数。默认的 `load(signal)` 接收 `AbortSignal`，返回 `Promise<Uint8Array>`。

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## 流光点选

默认每题一轮。组件将服务端返回的动画 WebP 直接交给浏览器播放，按顺序展示三个提示图标。用户点满后，适配器将题目标识和原图坐标编码为答案，重试当前调用。更换题目会释放上一张动画和提示图的临时地址。

## 取题和提交的结果

- `POST /captcha` 的响应体是 hix 的二进制题目。适配器将其解码为 `[seed, round_li, width, height]` 交给 [Captcha](https://webc.site/zh/ui/Captcha)。请求失败时抛出错误。
- `send(answer)` 用编码后的答案重试原 RPC。再次遇到验证码时返回题目字节，空字节数组表示需要重新取题。返回 `true` 表示验证码流程结束，原 RPC 的业务结果或错误仍由原调用方接收。
- 普通请求或流式请求的首帧收到 `STATE_CAPTCHA` 时自动弹窗。已有题目直接展示，缺少题目或点击刷新时才请求 `POST https://api.example.com/v1/captcha`。
- 客户端单独重试原调用，把答案写入请求体的 `extra_li`，类型为 `EXTRA_CAPTCHA_ANSWER`。答案直接使用二进制，其他扩展保持不变。答错后在同一弹窗换题。需要先验证再发送业务请求时调用 `reqCap` 或 `streamCap`。
- 多个请求依次弹窗，各自提交答案。关闭弹窗时，对应请求以 `AbortError` 结束。切换站点前调用 `unset()` 关闭弹窗、取消排队并注销配置。
