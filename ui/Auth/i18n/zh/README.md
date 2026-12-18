# 登录、注册与多账号切换

运行 `webc add Auth`，如需内置设置页再运行 `webc add UserConf`。先绑定账号管理接口，再选择开放哪些登录方式。邮箱、手机密码、短信和第三方授权都可以独立启用。

账号状态可以独立订阅。打开登录框或挂载内嵌视图时才加载表单和账号列表，等待时显示 `Load`。关闭弹窗后，迟到的模块不会挂载。

## 初始化账号管理

`init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` 的前五个参数是应用提供的函数。示例中 `initSettings` 是 [UserConf](https://webc.site/zh/ui/UserConf) 的 `init`。第六个参数是设置页挂载函数，省略时隐藏设置入口。第七个参数是用户协议 Markdown 地址。只需协议时第六位传 `undefined`。

```js
const settings = initSettings(loadProfile).push(nameField(rename)),
  offAccounts = init(
    accountLi,
    switchAccount,
    signout,
    signoutAll,
    forget,
    settings,
    '/legal/$LANG/terms.md'
  ),
  offEmail = setEmail(loginEmail),
  offWatch = onAuth(renderUser, showError),
  user = await authOpen()

if (user) {
  const [, name] = user
  showName(name)
}
```

## 账号设置

当前账号和其他已登录账号的操作菜单均可显示「设置」。点击后在同一弹层打开所选账号的资料，保留当前登录身份。左上角返回列表，下方的关闭按钮结束弹窗。已退出的账号没有设置入口。

`settings(dom, uid, refresh, onBack)` 按用户 ID 挂载并返回卸载函数。自定义设置页调用 `onBack()` 返回账号列表。资料保存成功后调用 `refresh()` 更新账号列表。使用 [UserConf](https://webc.site/zh/ui/UserConf) 可按顺序追加头像、用户名、多个邮箱、多个手机号、密码和自定义字段。演示中使用验证码 `123456`，原密码为 `demo`。变更只保留在当前页面。

## 登录成功返回什么

邮箱密码、手机密码、短信验证码和第三方登录成功后，都返回 `[uid, name]`。注册并登录、切换账号也返回这两个值。`uid` 是服务端分配的正整数用户 ID，`name` 是昵称字符串。界面显示昵称，账号操作始终使用 `uid`。

- `loginEmail(email, password)` 成功返回 `[1, 'Mira']`。
- `loginPhone(phone, password)` 和 `loginSms(phone, code)` 登录同一个账号时，都返回 `[4, 'Noah']`。
- `authorize(type_id, uid)` 通过微信授权成功时，例如返回 `[1042, '林夏']`。

以上是演示数据。所有后端回调都可以直接返回结果，也可以返回解析为该结果的 Promise。登录成功时，服务端应已建立会话，下一次 `accountLi()` 查询能读到相同的 `uid` 和 `name`，且该行状态为 `CURRENT`。

## 账号列表返回什么

`accountLi()` 返回账号行数组，每行格式为 `[uid, name, state, method, account?, avatar?]`。没有记录时返回 `[]`。查询失败时抛出错误，界面提供重试。

```js
const rows = [
  [1042, '林夏', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` 和 `name` 与登录结果一致。每个用户一行。同一手机号从密码改用短信登录时，更新原行的 `method`。
- `state` 表示账号状态。`CURRENT`（2）为当前账号，`SIGNIN`（1）为其他已登录账号，`EXITED`（0）为已退出账号。最多一行是当前账号。
- `method` 是登录方式的数字编号。邮箱为 `EMAIL`（1），手机密码为 `PHONE`（5），短信为 `SMS`（4）。第三方登录直接填 `setProvider` 中的平台 ID。
- `account` 是邮箱或手机号字符串，供列表显示和重新登录时回填。手机号保留区号和前导零。账号与昵称相同时只显示一次。
- `avatar` 是可选的[头像](https://webc.site/zh/ui/Avatar)图片地址。第三方账号带头像时第五列填空字符串，无头像时可直接在第四列结束。未传地址或加载失败时不显示头像、昵称首字或占位图。头像位于行尾，已退出账号的头像显示为灰色。

例如 `[1042, '林夏', CURRENT, 15]` 中，`1042` 标识用户，`15` 标识微信。后端只返回平台 ID，列表和登录按钮共用 `setProvider` 的平台名称，中文显示「微信」，英文显示「WeChat」。界面不显示用户 ID 或平台 ID。

## 切换、退出与移除

- `switchAccount(uid)` 切换到已登录账号或进入当前账号，成功返回 `[uid, name]`。
- `signout(uid)` 退出一个账号，成功返回 `ACCEPTED`，保留该行并将状态改为 `EXITED`。
- `signoutAll()` 退出本机所有账号，成功返回 `ACCEPTED`，保留所有记录。
- `forget(uid)` 从服务端移除本机列表中已退出账号的显示记录，成功返回 `ACCEPTED`。用户仍可重新登录。

`ACCEPTED` 的值为 `1`。以上操作被拒绝时返回 `REJECTED`（0），请求异常时抛出错误。操作期间按钮原位显示 [Load](https://webc.site/zh/ui/Load) 动画。成功后重新查询列表，失败时允许重试。

关闭弹窗只结束界面等待。已提交的登录、注册、重置密码、切换、退出和移除操作会继续执行。会话变更成功后，Auth 会刷新仍在订阅的账号列表并通知其他标签页。只有发送验证码的 `send` 回调接收 `AbortSignal`。

## 按需启用登录方式

每个渠道一次配置。登录验证失败返回 `REJECTED`（0），账号未注册返回 `NOT_REGISTERED`（-1），请求异常时抛出错误。常量均从 `./ui/Auth/_.js` 导入。

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` 启用邮箱密码登录。
- `setSms(loginSms, loginPhone, send, reset?, signup?)` 统一配置短信和手机密码登录。
- 只用手机密码可调用 `setSms(undefined, loginPhone)`。只用短信可调用 `setSms(loginSms, undefined, sendSms)`。登录页使用 [TabLine](https://webc.site/zh/ui/TabLine) 切换渠道。两种手机登录方式都启用时，通过「手机登录」旁的 [DropChoice](https://webc.site/zh/ui/DropChoice) 切换。标题保持不变，箭头标识当前方式。保留手机号，清空密码和验证码。
- 再次配置会替换整个渠道。调用 `offEmail()`、`offSms()` 或 `offProvider()` 可分别注销整组回调。

## 手机区号

手机密码登录、短信登录、注册与重置密码共用 [InputPhone](https://webc.site/zh/ui/InputPhone)。可以输入区号、地区名或两位地区代码筛选，也可以在手机号栏粘贴完整号码。切换登录方式或界面语言时保留已填号码和区号。

Auth 调用 `setName('auth')`，把最近输入的手机号、区号和地区保存在本机 localStorage 的 `webc:phone:auth` 中。同源标签页间同步，不保存密码和验证码。重新登录指定账号时优先回填该账号。没有记录时，根据当前界面语言推断默认区号。清空手机号后保留区号。共用设备上的其他人也能看到已保存的号码。

所有手机回调接收带加号和区号的字符串。例如选择 +86 并填写 `13800000000`，发送时调用 `sendSms(SMS, '+8613800000000', signal)`，验证时调用 `loginSms('+8613800000000', '123456')`。账号列表也用该格式回填。切换区号后清空验证码，切回原号码可继续原来的重发倒计时。

## 注册与重置密码

邮箱和手机共用以下回调格式。`account` 是当前渠道的邮箱或手机号，`code` 是保留前导零的验证码字符串。验证失败返回 `REJECTED`，请求异常时抛出错误。

- `send(kind, account, signal)` 成功返回距下次允许发送的秒数。演示默认返回 `60`，正式接入时以服务端返回的秒数为准。`kind` 为短信登录 `SMS`（4）、注册 `SIGNUP`（2）或重置密码 `RESET`（3）。[InputCode](https://webc.site/zh/ui/InputCode) 按用途、渠道和账号分别计时，发送期间和倒计时内禁用发送按钮。
- `reset(account, newPassword, code)` 成功返回 `ACCEPTED`。该渠道需要同时配置发送验证码和密码登录。成功后回到该渠道的密码登录页。
- `signup(account, name, password, code)` 注册并登录，成功返回 `[uid, name]`。该渠道需要同时配置发送验证码。登录返回 `NOT_REGISTERED` 时可进入注册流程。只启用注册时，可调用 `setEmail(loginEmail, send, undefined, signup)`。
- 点击注册或重置密码时，按本次操作可用的渠道决定入口。两种都支持时先选择手机号或邮箱，只有一种时直接填写，没有可用渠道时隐藏入口。返回选择页后分别保留邮箱和手机号。密码框复用 [InputPassword](https://webc.site/zh/ui/InputPassword)。
- 提供 `agreementUrl` 时，注册按钮下方显示《用户协议》。点击后通过 [BoxMd](https://webc.site/zh/ui/BoxMd) 打开文档，地址中的 `$LANG` 会替换为当前语言。关闭协议后保留原表单和验证码倒计时。省略地址时隐藏整行。

## 第三方登录

`setProvider(authorize, provider_li)` 按列表顺序显示平台。授权回调为 `authorize(type_id, uid)`。

- 点击平台按钮时 `uid` 为 `0`。从已退出账号重新授权时传入该行的数字用户 ID，以便区分同一平台上的多个账号。
- 授权成功返回 `[uid, name]`。例如用户「林夏」通过微信登录后，主行显示「林夏」，次行显示「微信」。
- 用户取消授权时直接 `return` 或返回 `null`。弹窗保持原页面、已填内容和原提示，可以重新尝试。明确返回 `NOT_REGISTERED` 才会按配置进入注册流程。
- 平台的类型 ID 与服务端账号记录中的 `method` 一致，使用互不重复且避开 `1` 至 `5` 的正整数。

```js
const offProvider = setProvider(authorize, [
  ['公司账号', 'CompanyLogin', 21],
  ['合作伙伴', 'PartnerLogin', 22]
])
```

每行是 `[显示名称, CSS 类名, 类型 ID]`。图标使用 SVG 背景图。相同类名同时应用于 [DropBar](https://webc.site/zh/ui/DropBar) 行内按钮和 [DropGrid](https://webc.site/zh/ui/DropGrid) 弹出面板。

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` 提供九个平台的示例列表并导入配套样式。可以按业务选择、排序和修改类型 ID。完全自定义时只需导入 `setProvider` 并提供自己的样式。

## 会话与同步

- `onAuth(renderUser, showError?)` 首次订阅时查询账号，随后将当前用户 ID 和列表传给 `renderUser(uid, rows)`。没有当前账号时 ID 为 `0`。查询失败只调用 `showError(error)`。两个回调均无需返回值。
- `setBroadcast('app:auth')` 启用同源标签页同步。频道只发送刷新通知，各页面自行查询账号。应用在其他地方修改会话后调用 `await authRefresh()`。它等待本次刷新完成，列表通过 `onAuth` 交付。
- `init`、`onAuth` 和每个 `setXxx` 都返回独立清理函数。离开页面时调用 `offWatch()` 取消订阅。切换应用时调用 `offAccounts()`、`offEmail()` 等释放配置。
- 需要隔离的登录实例时使用命名导出 `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`。`methods(channel)` 返回该渠道的回调数组，`providerLi()` 返回 `[授权函数, 平台列表]`，`renderAvatar` 渲染账号头像，`phone_name` 是手机号草稿名称。返回独立实例的 `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]`，模块默认导出与 `setEmail`、`setSms`、`setProvider` 共用应用级实例。

## 弹窗与内嵌

`authOpen(dom?)` 已绑定 [Box](https://webc.site/zh/ui/Box)，默认挂载到页面根节点。登录或切换成功返回 `[uid, name]`，关闭、取消或尚未初始化时返回 `false`。关闭后恢复焦点。需要在页面卸载时手动关闭弹窗，可调用 `const [result, close] = authDialog(dom)`，用 `await result` 获取相同结果。

内嵌时使用默认导出 `Auth`。调用 `const unmount = Auth(dom, onDone)` 挂载，成功时执行可选回调 `onDone([uid, name])`。离开页面调用 `unmount()`。

## 请求需要登录时自动弹出

运行 `webc add api` 并在应用入口执行 [init(url)](https://webc.site/zh/ui/api)。默认配置通过 [Auth.hix](https://webc.site/zh/ui/Auth.hix) 处理 `NeedSignin`。并发请求共用一个弹窗，各请求保留原错误。登录后由业务决定是否重试。只使用独立登录框时无需配置 RPC。

将生成的登录 RPC 绑定到账户接口时保留原始返回值。登录接口应允许访客调用。

```js
setEmail(loginRpc)
```

## 演示账号与密码

演示不连接真实服务，请勿输入真实密码。点击「重置演示」还原初始账号。

- Mira · `mira@example.com` · 密码 `demo` · 当前账号
- Kai · `kai@example.com` · 密码 `demo` · 已登录，点击即可切换
- Alex · `demo@example.com` · 密码 `demo` · 已退出，点击可重新登录
- 在邮箱登录页输入 `new@example.com` 和任意演示密码，提交后选择「通过邮箱注册」，邮箱已填好，昵称和密码自定。手机登录请选择 +86 并输入 `13800000000`，密码 `demo`，也可切换到短信登录。注册、重置密码和短信登录的演示验证码都是 `123456`。发送期间只显示 Load 动画，发送期间和 60 秒重发倒计时内禁用发送按钮。发送成功后，按钮内显示「验证码已发送」和剩余秒数，输入框可以继续填写。
- 第三方账号登录提供 Google、Apple、GitHub、Microsoft、微信、Telegram、Discord、GitLab 和 Facebook。点击下拉箭头体验更多登录方式。微信演示用户为「林夏」。切换语言只改变平台显示名称。所有授权均为本地模拟。

## 多标签页同步

在同一浏览器打开两个演示页，分别打开账号列表。在第一页切换到 Kai，第二页的当前账号会同步置顶。再试试退出或移除账号。正在填写的登录、注册表单会保留输入。

演示用同源本地存储模拟后台，账号列表只共享数字 ID、登录状态和登录方式。手机号单独使用 `webc:phone:auth-demo`，点击「重置演示」可清空。昵称和密码仅保存在当前页内存中，其他页面将自建账号显示为「演示用户」。正式接入时用 `setBroadcast` 配置广播频道。

## 登录与账号管理

- 当前账号始终排在第一位。点击账号行或向右箭头进入该账号。点击已退出账号可重新登录。
- 桌面端悬停或用键盘聚焦账号行时，头像原位显示操作按钮。触屏设备上操作按钮始终可见。点击账号右侧的下拉三角，选择「退出」即可退出该账号。点击垃圾桶可移除已退出账号的显示记录。
- 列表下方右侧的「全部退出」会退出本机所有账号，保留记录。全部退出后，只显示「添加账号」。
- 账号较多时，列表最多占视口高度的 40%，可用滚轮、触摸或拖动滚动条浏览。
- 点击左侧的「添加账号」进入登录表单，点击左上角的返回箭头回到账号列表。注册或重置有两种方式时，表单的返回箭头会先回到选择页，再返回原登录方式。短信登录转注册后返回会保留手机号，清空验证码。
- 第三方登录按钮按可用宽度排成一行。空间不足时，点击「更多登录方式」展开图标面板，用方向键选择平台，按回车登录。
- 邮箱登录和手机登录可以切换。切换时保留邮箱与手机号，清空密码与验证码。重置密码成功后回到对应渠道的密码登录。
