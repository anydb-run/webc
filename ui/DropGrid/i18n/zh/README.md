# 自动排布的图标菜单

运行 `webc add DropGrid`。圆形三角按钮展开图标面板，适合工具栏和登录弹窗。面板根据容器宽度、视口余量和最长标签选择行列数，末行居中。高度不足时可滚动。

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('更多操作', ['复制', '分享'])
```

- `DropGrid(dom, item_li, cls?)` 用 `dom` 的宽度排布图标。`cls` 是触发按钮样式，默认 `BtnC`。
- 每项为 `[回调, 图标类名]`，通过 `.CopyIcon > .Ico` 设置图标。`init(title, label_li)` 同步更新按钮的读屏名称和选项文字，已经展开的面板会重新测量。
- 方向键跨行或左右移动，回车执行，Esc 收起并把焦点还给按钮。组件复用 [DropMenu](https://webc.site/zh/ui/DropMenu) 的定位和关闭逻辑。移除前调用 `unmount()`。
- 如果需要在外面直接显示部分按钮，使用 [DropBar](https://webc.site/zh/ui/DropBar)。
