# Arrow Single-Select Dropdown Menu

Run `webc add DropChoice`. Ideal for toggling a mode next to a fixed title. The current item uses blue text and a left SVG arrow; when reopened, focus lands on the current item.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Mobile Login', ['Password Login', 'SMS Login'], 0)
```

- `DropChoice(dom, pick_li, cls?)` accepts option callbacks in order. The default style for the trigger button is `BtnIco`.
- `init(title, label_li, index?)` sets the screen reader label, option texts, and the zero-based selected index. The first item is selected by default on first render. Omitting the index when switching languages preserves the current selection.
- After selection, the menu collapses and the corresponding callback is invoked. Arrow keys move focus; Esc cancels. `unmount()` removes the button, panel, and listeners.
- For one-time operations, use [DropMenu](https://webc.site/zh/ui/DropMenu). For icon grids, use [DropGrid](https://webc.site/zh/ui/DropGrid).
