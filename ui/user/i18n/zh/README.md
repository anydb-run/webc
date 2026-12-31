# 登录状态与插件注册

`user` 是无界面、无样式的纯脚本基础设施，供 [Auth](../Auth/) 与各可插拔登录组件（[AuthMail](../AuthMail/)、[AuthSms](../AuthSms/)、[AuthOauth](../AuthOauth/)、[AuthAccount](../AuthAccount/)）共享账号状态、跨标签页广播与协议常量。

## 全局状态与会话接口

- `USER_ID`：当前登录用户 ID，未登录时为 `0`
- `USER`：当前用户行数组 `[uid, name, state, via, account?, avatar?]`，未登录时为 `null`
- `USER_LI`：本机账号列表快照
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, termsLoad?)`：绑定账号后端接口。可选的 `termsLoad(lang, signal)` 为注册表单提供[协议文档](https://webc.site/zh/ui/BoxMd)，返回 `[文档地址, Markdown 文本]` 或对应的 Promise。
- `onAuth(renderUser, showError?)`：订阅账号变化，首次订阅立即触发查询并回放最新快照
- `authRefresh()`：刷新当前账号快照并通知同源标签页
- `setBroadcast(name)`：启用或关闭 `BroadcastChannel` 跨标签页失效通知
- `use(...plugin_li)`：按插件 ID 注册或替换插件，返回仅注销自身那次注册的清理函数
- `pluginLi()` / `onPlugin(fn)`：读取或订阅当前已注册插件列表
- `sessionNew(onState?)`：创建完全隔离的会话与插件注册实例，供演示与多实例场景使用

## 协议常量

所有状态码、模式编号与数组下标常量统一从 `./ui/user/_.js` 导入，采用纯数组元组通信，无对象接口：

- 结果与状态：`NOT_REGISTERED`（-1）、`REJECTED`（0）、`ACCEPTED`（1）、`EXITED`（0）、`SIGNIN`（1）、`CURRENT`（2）
- 模式与插件编号：`EMAIL`（1）、`SIGNUP`（2）、`RESET`（3）、`SMS`（4）、`PHONE`（5）、`PROVIDER`（6）、`MANAGE`（7）、`ACCOUNT`（8）
- 插件类型：`PLUG_CHANNEL`（1）、`PLUG_OAUTH`（2）、`PLUG_ACCOUNT`（3）
- 账号行下标：`U_ID`、`U_NAME`、`U_STATE`、`U_VIA`、`U_ACCOUNT`、`U_AVATAR`
