# 随顶部导航调整位置和高度的吸顶侧栏

给侧栏添加 `.DocRail`，与正文并排放置。页面滚动时，侧栏停在导航下方，内容过长时可以独立滚动。

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- `--nav-top` 控制吸顶位置，默认预留 82px。
- `--rail-gap` 控制底部留白，默认预留 20px。最大高度从 `100dvh` 中扣除这两段距离。
- [Menu](https://webc.site/zh/ui/Menu) 和 [Timeline](https://webc.site/zh/ui/Timeline) 已包含侧栏样式。多栏布局可配合 [DocGrid](https://webc.site/zh/ui/DocGrid) 使用。
