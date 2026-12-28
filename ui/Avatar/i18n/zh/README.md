# 圆形头像

运行 `webc add Avatar`。在账号列表或个人资料中展示头像，图片按中心裁剪为圆形。

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` 挂载图片并返回卸载函数。图片旁已有昵称时省略替代文本。
- 没有头像地址时无需挂载。图片加载失败时组件自行移除，不显示首字、占位图或破图。
- 静态头像可用命名导出 `avatarClass(dom, cls, alt?)`。给 `.Avatar.Sunset` 设置 `background-image: url('./svg/sunset.svg')`，调用 `avatarClass(host, 'Sunset', 'Mira')` 即可。返回值同样是卸载函数。
- 默认直径为 40 像素，在容器上设置 `--avatar-size` 可调整大小。离开页面时调用 `unmount()`。

[Auth](https://webc.site/zh/ui/Auth) 使用账号列表的可选头像地址。头像位于账号行尾。已退出账号的头像使用灰度滤镜，其他账号保留原色。
