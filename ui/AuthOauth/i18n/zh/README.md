# 第三方授权登录插件

面向 [Auth](../Auth/) 的独立第三方账号登录插件，按需注入授权回调与平台列表，并在打开登录表单时动态加载 [DropBar](../DropBar/)。

## 用法

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- 参数按位置传入：`(authorize, provider_li)`。
- 每一项格式为 `[显示名称, CSS 类名, 平台数字 ID]`，ID 需避开 `1` 至 `8`。
- `provider_li.js` 内置九个常用平台与配套图标样式；自定义平台时可不导入该文件。
