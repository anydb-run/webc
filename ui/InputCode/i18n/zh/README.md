# 验证码输入与重发倒计时

运行 `webc add InputCode`。一个组件挂载账号和验证码两个输入框，一次设置两行文案。

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('邮箱', '验证码', '请输入邮件中的验证码')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` 默认使用邮箱，账号必填。格式有误时在账号下方提示，并停止发送。短信表单传入 `'tel'`，再调用 `init('手机号', '验证码', '请输入短信中的验证码')`。
- `init(account_label, code_label, hint?)` 原地更新两行标签与验证码提示。省略提示时清除旧提示。切换语言保留输入值、焦点和倒计时。
- `sendCode(account, signal)` 接收去掉首尾空格的邮箱或手机号字符串和 `AbortSignal`。可直接返回等待秒数，也可返回 `Promise<number>`。演示默认返回 `60`，即 60 秒后允许重发。正式接入时以服务端返回的秒数为准。
- 只有正数会启动倒计时。返回 `0` 表示未发送，抛出错误时按钮提示重试。发送期间按钮显示 [Load](https://webc.site/zh/ui/Load) 动画，发送成功后显示「已发送」和[圆环倒计时](https://webc.site/zh/ui/Countdown)。悬停、轻触或用键盘聚焦可查看重发提示。发送和倒计时期间不能重复发送。组件卸载会中止发送请求。
- 发送成功后聚焦验证码输入框。`code.value` 是字符串，保留开头的零。切换账号或发送成功后，旧验证码和对应的错误提示一起清空。切回原账号时恢复剩余时间。
- `unmount()` 卸载两行，取消请求，清理验证码、定时器和监听。

## 表单已有账号输入框

示例中 `initSender` 是本组件导出的 `init`。

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('验证码', '请输入邮件中的验证码')
```

`account` 是已有的原生输入框，由表单管理。复用同一个 `mount` 可跨表单保留倒计时。短信登录、注册和重置密码分别创建发送器，各自独立计时。

组合 [InputPhone](https://webc.site/zh/ui/InputPhone) 时，使用 `mount(form, phone.input, phone.number)`。可选的第三个参数是读取账号字符串的函数，发送、判断账号变化和倒计时都使用它返回的完整号码。
