# 随顶部导航调整位置和高度的吸顶侧栏

给侧栏添加 `.DocRail`，与正文并排放置。页面滚动时，侧栏停在导航下方，内容过长时可以独立滚动。

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- 文档导航、文章目录和博客时间线使用 [Scroll](https://webc.site/zh/ui/Scroll) 滚动列表，标题和筛选栏留在顶部。列表超出可用高度时，滚动或将指针移到滑块区域即可看到滚动条。切换文章时，当前项会滚入可视区域。
- `--nav-top` 控制吸顶位置，默认预留 82px。
- `--rail-gap` 控制底部留白，默认预留 20px。最大高度从 `100dvh` 中扣除这两段距离。
- [Menu](https://webc.site/zh/ui/Menu) 和 [Timeline](https://webc.site/zh/ui/Timeline) 已包含侧栏样式。多栏布局可配合 [DocGrid](https://webc.site/zh/ui/DocGrid) 使用。
