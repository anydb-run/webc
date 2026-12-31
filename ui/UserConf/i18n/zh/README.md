# 按需组合账号设置

用 `init(load)` 创建设置页，按显示顺序 `push` 字段。每个实例独立配置，未加入的字段不显示。最小配置只需一个字段。

```js
const settings = init(load).push(nameField(rename))
```

打开设置页时读取当前账号的资料。进入联系人列表或编辑页时才加载该页所需的组件。手机号输入框与验证码组件并行加载。联系方式和密码编辑页使用[骨架屏](../Load/)，按输入框数量和操作栏高度预留空间。再次进入已加载的页面时直接显示内容。等待期间可以返回，迟到的结果不会覆盖当前页面。

演示中的「已有头像」开关用于对比上传和裁剪两种入口。关闭后再打开，会恢复上次保存的头像。开关只影响演示，接入时由资料中的头像地址决定显示状态。

## 组合字段

`push(...field_li)` 返回同一个挂载函数，支持链式调用。在页面打开期间追加字段，已有输入和验证码倒计时会保留。

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` 是 [Auth](https://webc.site/zh/ui/Auth) 的 `init`。也可以直接调用 `const unmount = settings(dom, uid, onSaved, onBack)`。传入 `onBack` 时，首页显示返回按钮。保存成功后调用可选的 `onSaved` 通知外部刷新账号列表。离开页面调用 `unmount()`。

## 编辑方式

- 没有头像时显示「头像」，点文字或铅笔直接选图。已有头像时点图片或铅笔进入 [ImgCrop](https://webc.site/zh/ui/ImgCrop)，可重新裁剪或换图。保存后才更新头像。
- 用户名用 [InlineEdit](https://webc.site/zh/ui/InlineEdit) 原地编辑。回车保存，Esc 取消。
- 密码和联系方式在独立页面编辑。返回时丢弃未提交的内容。设置首页只显示主要邮箱和主要手机号。

## 读取资料

`load(uid, signal)` 返回 `[用户名, 邮箱列表, 手机号列表, 头像地址, 是否已设密码]`。每条联系方式是 `[值, 是否主要]`。每种联系方式各有一个主要项，空列表用 `[]`，没有头像用空字符串。不要返回密码。

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` 是打开设置的那一行的用户 ID，可能与当前账号不同。服务端应按该 ID 检查登录状态和操作权限。加载失败可重试，离开设置页会取消加载并忽略迟到的结果。

## 保存资料

回调可直接返回结果，也可返回 Promise。除上传和发送验证码外，保存成功返回 `1`，拒绝返回 `0`，请求异常直接抛出。失败时保留输入。保存期间禁止重复提交。返回或关闭弹窗后，已提交的操作继续执行，成功后仍通知外部刷新。

- `rename(uid, name)` 保存去除首尾空白的用户名，对应账号列表中的显示名。
- `upload(uid, file)` 接收裁剪后的 512 × 512 PNG 文件。成功返回可显示的头像地址，失败返回空字符串。可用 `avatarField(upload, renderAvatar)` 自定义头像显示，`renderAvatar(dom, url)` 返回卸载函数。头像地址需要能被画布读取。若展示值是资源标识，可再传入第三个参数 `source(value, container)` 返回可读取的图片地址。
- `avatarField(upload, renderAvatar, source, min_size)` 的第四个参数可指定原图上的最小裁剪边长。默认按 2 倍显示保留 256 像素。使用默认渲染时，可写成 `avatarField(upload, undefined, undefined, 320)`。图片解码失败或尺寸不足时无法保存。
- `changePassword(uid, current, next)` 修改密码。首次设密码时 `current` 为空字符串。界面核对两次新密码，服务端校验当前密码和新密码。

## 多个邮箱和手机号

两类联系方式共用同一套操作。首次点击铅笔直接添加。已有记录时点击铅笔进入管理列表，底部的加号按钮可以添加更多记录。每条都可编辑。其他项的菜单可以设为主要或确认移除。要移除主要项，先将另一条设为主要。

- `send(uid, value, signal)` 向新邮箱或手机号发送验证码，返回重发等待秒数。发送失败抛出异常。取消编辑时中止发送。手机号含国际区号，例如 `+8613900000000`。
- `save(uid, previous, value, code)` 校验并添加或替换联系方式。添加时 `previous` 为空字符串，首条自动成为主要项。替换时保留原来的主要状态。
- `primary(uid, value)` 将指定值设为该类型唯一的主要项。原主要项保留为普通项。
- `remove(uid, value)` 移除非主要项。

## 扩展

`settings.push(customField)` 追加自定义组件。`customField(dom, uid, profile, onSaved, open)` 收到挂载节点、用户 ID、当前资料、刷新回调和打开子页的函数。组件可组合 [EditRow](https://webc.site/zh/ui/EditRow)，保存成功后调用 `onSaved?.()`，返回卸载函数释放自己的监听和资源。

调用 `open(view)` 进入子页。`view(body, setTitle, back)` 在 `body` 内挂载内容，调用 `setTitle(text)` 更新标题，返回卸载函数。保存成功或取消时调用 `back()`。多层页面可用 `open(view, previous)` 指定如何重建上一页，省略时返回设置首页。
