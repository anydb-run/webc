# RPC 需要登录时自动打开登录框

运行 `webc add Auth.hix` 安装 [Auth](https://webc.site/zh/ui/Auth) 和 RPC 适配器。全站已调用 [api 的 init(url)](https://webc.site/zh/ui/api) 时，只需初始化账号管理并选择登录方式，无须重复绑定弹窗。

## 单独接入

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## 账号接口的返回值

适配器直接使用 [Auth 的账号接口](https://webc.site/zh/ui/Auth)。接入生成的 RPC 时，以下是各函数成功后的结果。

- `accountLi()` 返回 `[uid, name, state, method, account?, avatar?]` 组成的数组，空列表返回 `[]`。第三方账号的 `method` 是平台 ID，平台名称由前端翻译。可选的 `avatar` 是头像地址。
- `loginEmail(email, password)` 和 `switchAccount(uid)` 返回 `[uid, name]`。手机密码、短信和第三方登录也使用这个格式。
- `signout(uid)`、`signoutAll()` 和 `forget(uid)` 返回 `ACCEPTED`（1）。操作被拒绝返回 `REJECTED`（0），登录时账号未注册返回 `NOT_REGISTERED`（-1）。请求异常直接抛出。

## 登录弹窗与原请求

- `authHix()` 将 `authDialog` 绑定到 RPC。自定义弹窗时调用 `init(dialog)`，两种方式都返回注销函数。
- `dialog()` 返回 `[result, close]`。登录成功时 `await result` 得到 `[uid, name]`，关闭时得到 `false`。`close()` 只关闭界面，已提交的登录继续执行。
- 收到 `NeedSignin` 时，并发请求共用一个弹窗。每个请求仍以原状态失败，登录成功后由业务决定是否重试。未初始化账号管理时不弹窗。
- 切换站点时调用 `offDialog()` 关闭弹窗并注销绑定，再调用 `offEmail()`、`offAccounts()` 和 `offRpc()` 释放其他配置。
