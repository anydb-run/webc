# 一次启用站点请求、验证码和登录弹窗

运行 `webc add api` 安装默认配置与依赖。应用创建页面前调用一次 `init(url)`，必填参数为完整的 HTTP 或 HTTPS 网址，可带路径前缀。

```js
import { init as initApi } from './ui/api/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'

const offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offSite = initApi('https://api.example.com/v1')
```

`initApi(url)` 默认绑定登录和验证码弹窗，返回注销函数 `offSite`。只使用 HTTP、RPC 和图形验证码时可省略账号配置。

## 需要后端提供的数据

- `accountLi()` 返回账号列表，每行是 `[uid, name, state, method, account?, avatar?]`。第五列是邮箱或手机号，第三方用第四列的平台 ID。第六列可传头像地址。
- `loginEmail(email, password)`、其他登录方式和 `switchAccount(uid)` 成功返回 `[uid, name]`。`signout(uid)`、`signoutAll()` 和 `forget(uid)` 成功返回 `ACCEPTED`（1）。完整示例和失败状态见 [Auth](https://webc.site/zh/ui/Auth)。
- 图形验证码默认从 `POST /captcha` 获取二进制题目。答案随原 RPC 提交，应用读取该 RPC 自身的业务结果。详见 [Captcha.hix](https://webc.site/zh/ui/Captcha.hix)。

## 修改一项默认配置

- [net/default.js](https://webc.site/zh/ui/net) 初始化 HTTP 地址，提供附带当前语言的传输函数。
- [hix/default.js](https://webc.site/zh/ui/hix) 让 RPC 使用相同地址和传输函数，可在这里调整合批阈值。
- [Captcha.hix/default.js](https://webc.site/zh/ui/Captcha.hix) 配置取题路径和请求方式。
- [Auth.hix/default.js](https://webc.site/zh/ui/Auth.hix) 将登录框绑定到全站账号配置。初始化账号管理后才会弹窗。

## 只启用部分功能

下例使用 HTTP、RPC 和验证码。按需选择各模块的 `default.js`，同一站点只执行一种初始化方式。

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  offSite = $un([offHttp, rpc(url, send), captcha()])
```

切换站点时调用 `offSite()` 关闭弹窗、取消排队并释放本次绑定。应用另行注册的回调由应用清理，例如调用 `offEmail()` 和 `offAccounts()`。手动弹窗和网络触发共用 [Box](https://webc.site/zh/ui/Box)。
