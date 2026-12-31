# 多账号管理插件

面向 [Auth](../Auth/) 的独立账号列表与切换插件，未注册时不加载 [ManageList](../ManageList/)、[Avatar](../Avatar/)、[Pop](../Pop/) 与 [Scroll](../Scroll/)。

## 用法

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- 可选参数 `renderAvatar(dom, avatar)` 自定义头像渲染，省略时默认使用 [Avatar](../Avatar/)。
- 列表中已退出账号的重新登录动作由当前已注册的渠道与第三方插件动态决定。
- 未注册此插件时，`Auth` 直接进入登录表单，不显示账号列表与返回列表按钮。
