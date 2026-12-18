# 流光点选验证码

按上方提示顺序，在流动的星云中依次点击三个图形。点击已标记的数字可撤销该次及后续点击，点击刷新按钮可换题。

运行 `webc add Captcha` 安装组件，通过回调提供题目和校验结果。使用 [hix](https://crates.io/crates/hix) 后端时，直接运行 `webc add Captcha.hix`，参见[验证码接入](https://webc.site/zh/ui/Captcha.hix)。

## 默认接入

使用 [api](https://webc.site/zh/ui/api) 初始化全站请求后，`Captcha.hix/default.js` 会自动取题、打开 [Box](https://webc.site/zh/ui/Box) 并用答案重试原请求。页面不用再创建弹窗或注册提交函数。

## 独立接入

取题与提交都是必需操作，每次验证独立初始化。

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## 取题与校验的返回值

两个回调均可直接返回数组或异步返回相同的数组。常量从 `./ui/Captcha/_.js` 导入。

- `load(signal)` 返回一道题 `[seed, round_li, width, height]`。`seed` 是提交时原样传回的题目标识，宽高使用原图像素。
- `round_li` 中每轮为 `[kind, hint_li, image]`。点选题的 `kind` 为 `KIND_ICON`（编号 1）。`hint_li` 按点击顺序排列 SVG Blob，点击次数为 `hint_li.length`。`image` 是动画 WebP Blob。
- `submit(seed, click_li, signal)` 接收按轮次合并的原图坐标 `[[x, y], ...]`。通过返回 `[PASS]`。答错返回 `[RETRY]` 时组件重新调用 `load`，返回 `[RETRY, next]` 时直接显示下一题。`next` 与 `load` 的返回格式相同。
- 请求异常时抛出错误，仍挂载的组件倒计时 3 秒再取题。两个回调都接收 `AbortSignal`，卸载时中止当前请求。

## 挂载与弹窗

- `mount(dom, onDone?, challenge?)` 返回卸载函数。通过后调用 `onDone()`。
- `open(signal?, challenge?, dom?)` 打开绑定好的弹窗，通过后返回 `true`，关闭或中止后返回 `false`。可传入已有题目和指定的弹窗容器。
- 内嵌时用 `const unmount = mount(dom, onDone)`，离开页面调用 `unmount()`。
- 只需内嵌时，也可用默认导出 `Captcha(dom, load, submit, onDone?, challenge?)`，同样按位置传入取题与提交函数。
- 传入已解码的 `challenge` 可跳过首次取题。

## 本地演示

演示从站点的 `/captcha/` 目录加载静态文件，在 Web Worker 内运行与服务端共用的 Rust 代码。布局、粒子绘制、动画 WebP 编码和点选校验都在浏览器内完成，无需接入业务接口。

内嵌和弹窗各自持有当前题目。刷新会替换旧题，答错或过期会生成新题。关闭弹窗或卸载组件会终止对应的 Worker。

更新演示时，在 `captcha_verify` 目录运行 `./wasm.sh` 和 `bun tests/wasm.js`，将 `npm/` 中的 `captcha_verify.js` 和 `captcha_verify_bg.wasm` 一起复制到本站的 `public/captcha/`。

正式接入时由服务端生成题目和验证答案，浏览器直接播放收到的动画。组件只根据题图区域换算原图坐标，缩放或换行不会把提示条计入点击位置。
