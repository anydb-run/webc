# Auto-arranged Icon Menu

Run `webc add DropGrid`. The circular triangle button expands an icon panel, suitable for toolbars and login modals. The panel picks rows and columns based on container width, viewport space, and the longest label; the last row is centered. It scrolls if height is insufficient.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('More Actions', ['Copy', 'Share'])
```

- `DropGrid(dom, item_li, cls?)` arranges icons using the width of `dom`. `cls` is the trigger button style, defaulting to `BtnC`.
- Each item is `[callback, icon_class]`, with icons set via `.CopyIcon > .Ico`. `init(title, label_li)` synchronously updates the button's screen-reader name and option text; an already expanded panel is remeasured.
- Arrow keys move across rows or left/right; Enter executes; Esc collapses the panel and returns focus to the button. The component reuses the positioning and closing logic of [DropMenu](https://webc.site/zh/ui/DropMenu). Call `unmount()` before removal.
- To display some buttons directly outside, use [DropBar](https://webc.site/zh/ui/DropBar).
