# 邮箱登录与注册插件

面向 [Auth](../Auth/) 的独立邮箱渠道插件，按需注入邮箱密码登录、验证码发送、重置密码与注册回调。

## 用法

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- 参数按位置传入：`(login, send?, reset?, signup?)`。
- 省略 `send` 或 `signup` 时隐藏注册入口；省略 `login`、`send` 或 `reset` 时隐藏重置密码入口。
- 邮箱输入框组件 [Input](../Input/) 在打开邮箱表单时才通过动态 `import` 按需加载。
- 调用 `off()` 可随时注销该插件，Auth 界面会实时更新导航栏与注册/重置入口。
