# 自适应图标按钮栏

运行 `webc add DropBar`。按钮栏按顺序显示一行圆形图标。空间不足时，最后一个位置显示三角按钮，点击展开 [DropGrid](https://webc.site/zh/ui/DropGrid)。容器变宽后，更多按钮会回到行内。

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('更多登录方式', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` 接收容器、`[回调, 图标类名]` 列表和可选的按钮栏样式类。图标样式如 `.Google > .Ico` 同时作用于行内和面板。
- `init(title, label_li, aria_li?)` 设置展开按钮的读屏名称、面板文案和可选的行内按钮读屏文案。省略第三项时复用面板文案。
- `unmount()` 断开尺寸监听，关闭弹层并移除按钮。
