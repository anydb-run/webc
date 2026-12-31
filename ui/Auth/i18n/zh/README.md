# 可插拔登录与账号外壳

`Auth` 负责登录、注册、重置密码弹窗与内嵌流程编排，本身不包含任何具体渠道、第三方平台或账号列表实现。状态管理、广播与协议常量位于纯脚本模块 [user](../user/)，具体能力通过 `use(...)` 按需注册：

- [AuthAccount](../AuthAccount/)：多账号列表、切换、退出与移除
- [AuthMail](../AuthMail/)：邮箱密码登录、注册与重置密码
- [AuthSms](../AuthSms/)：手机密码登录、短信验证码登录、注册与重置密码
- [AuthOauth](../AuthOauth/)：第三方账号授权登录

## 加载与切换

- 打开时并行读取账号和加载界面。已有账号快照时直接进入对应步骤。账号列表按已知行数占位，和实际列表共用滚动高度上限。
- 当前步骤的标签栏、子菜单和输入框并行加载，按实际字段数显示一组[横向骨架](../Load/)，并给提交按钮预留位置。切换登录方式时，已加载的标签栏仍可操作，离开步骤后忽略迟到的结果。
- 启用第三方登录时，授权按钮和登录表单并行加载。表单可用后即可输入，授权按钮加载失败时可单独重试。只有第三方登录可用时，由它显示加载提示。
- 手机区号、验证码和协议内容按需加载。重复切换已加载的登录方式时，直接复用缓存。

## 基本用法

```js
import { init, onAuth, use } from './ui/user/_.js'
import { authOpen } from './ui/Auth/_.js'
import authAccount from './ui/AuthAccount/_.js'
import authMail from './ui/AuthMail/_.js'

init(accountLi, switchAccount, signout, signoutAll, forget, settings, termsLoad)
use(
  authAccount(),
  authMail(loginEmail, sendEmail, resetEmail, signupEmail)
)
const off = onAuth((uid, rows) => {
  console.log(uid, rows)
})
```

- 注册协议可选。传入 [BoxMd](https://webc.site/zh/ui/BoxMd) 的加载函数 `termsLoad(lang, signal)`，用户点击协议时才读取正文。省略时隐藏协议入口。
- 仅启用单个登录方式（例如只注册 `AuthMail`）时，顶部不显示 `TabLine` 切换栏。
- 注册或重置密码仅有一个可用渠道时，点击后直接进入对应表单，跳过渠道选择页；两个及以上渠道时显示动态选择页；无可用渠道时隐藏入口。
- 未注册 `AuthAccount` 时，打开后直接进入登录表单，不显示返回账号列表按钮。
- 独立隔离实例使用 `authBind()`，返回 `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`。

## 演示与能力开关

演示页提供「账号管理」「邮箱」「手机密码」「短信」「第三方登录」五个开关，实时调用 `use(...)` 切换已注册插件，用于验证导航栏、注册/重置渠道选择页与账号列表的变化。
