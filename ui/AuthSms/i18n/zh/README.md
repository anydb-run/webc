# 手机与短信登录插件

面向 [Auth](../Auth/) 的独立手机渠道插件，按需注入短信登录、手机密码登录、验证码发送、重置密码与注册回调。

## 用法

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- 参数按位置传入：`(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`。
- 同时启用手机密码登录与短信登录时，顶部选项卡会按需动态加载 [DropChoice](../DropChoice/) 提供子方式切换。
- 只启用其中一种方式时，不会加载 `DropChoice`。
- [InputPhone](../InputPhone/) 在打开手机表单时才通过动态 `import` 按需加载。
