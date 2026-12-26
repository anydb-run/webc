# A sticky sidebar that adjusts its position and height to the top navigation

Add `.DocRail` to the sidebar and place it alongside the main content. When the page scrolls, the sidebar stays below the navigation, and its content can scroll independently when it is too long.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- `--nav-top` controls the sticky position, reserving 82px by default.
- `--rail-gap` controls the bottom spacing, reserving 20px by default. The maximum height is calculated by subtracting these two distances from `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) and [Timeline](https://webc.site/zh/ui/Timeline) already include the sidebar styles. Multi-column layouts can be used together with [DocGrid](https://webc.site/zh/ui/DocGrid).
