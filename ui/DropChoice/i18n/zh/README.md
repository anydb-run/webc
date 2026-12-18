# 箭头单选下拉菜单

运行 `webc add DropChoice`。适合在固定标题旁切换一种模式。当前项使用蓝色文字和左侧 SVG 箭头，重新展开时焦点落在当前项。

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('手机登录', ['密码登录', '短信登录'], 0)
```

- `DropChoice(dom, pick_li, cls?)` 按顺序接收选项回调，触发按钮的默认样式为 `BtnIco`。
- `init(title, label_li, index?)` 设置读屏名称、选项文字和从零开始的选中下标。首次默认选中第一项。切换语言时省略下标可保留选择。
- 选中后收起菜单并调用对应回调。上下方向键移动焦点，Esc 取消。`unmount()` 移除按钮、面板和监听。
- 一次性操作使用 [DropMenu](https://webc.site/zh/ui/DropMenu)，图标网格使用 [DropGrid](https://webc.site/zh/ui/DropGrid)。
