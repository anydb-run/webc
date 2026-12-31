# A sticky sidebar that adjusts its position and height to the top navigation

Add `.DocRail` to the sidebar and place it alongside the main content. When the page scrolls, the sidebar stays below the navigation, and its content can scroll independently when it is too long.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- For document navigation, article tables of contents, and blog timelines, use the [Scroll](https://webc.site/zh/ui/Scroll) scrollable list. The title and filter bar remain fixed at the top. When the list exceeds the available height, scroll or move the pointer to the slider area to see the scrollbar. When switching articles, the current item will scroll into view.
- `--nav-top` controls the sticky position, reserving 82px by default.
- `--rail-gap` controls the bottom spacing, reserving 20px by default. The maximum height is calculated by subtracting these two distances from `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) and [Timeline](https://webc.site/zh/ui/Timeline) already include the sidebar styles. Multi-column layouts can be used together with [DocGrid](https://webc.site/zh/ui/DocGrid).
