# 多轮二进制点选验证码

基于零依赖二进制帧协议的点选验证码组件，支持多语言实时切换与配置生成、验证接口地址，点击校验完全交由后台完成。

- 挂载：`Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` 返回卸载函数
- 弹窗：`captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` 在玻璃弹窗中验证并兑回后台返回的二进制通行令牌 `Uint8Array`
- 协议解码模块位于 `js/` 目录，返回位置数组，零动态对象分配

## 参数

- `dom`：挂载容器节点
- `create_url`：获取二进制挑战帧的 `GET` 接口地址（必填）
- `verify_url`：提交二进制点击坐标的 `POST` 接口地址（必填）
- `browser_id`：浏览器绑定标识 `string | Uint8Array`（必填，无默认生成）
- `fetch_bin`：二进制请求器（必填），签名为 `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`：验证成功回调，接收后台返回的通行令牌 `Uint8Array`
