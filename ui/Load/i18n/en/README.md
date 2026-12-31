# Loading Prompts and Skeleton Screens

Importing `Load` alone displays a circular loading animation. If the page already imports `Lg`, its color scheme and glass background are inherited. The ring color can also be set via `--c-load`. The component automatically adapts to the system's reduced-motion settings.

## Key Integration Points

Place the `Load` node in the waiting area. When a request begins, set the container's `aria-busy`. Once finished, remove the indicator and restore the state. Use `Load Sm` inside the button and also set the native `disabled` attribute; the caller controls when to re-enable it.

## Usage examples

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Reserving Space for Forms and Lists

The demo enables "Persistent Skeleton" by default to make it easy to observe the dimensions and spacing of the two-line placeholders. Drag "Simulation Duration" to select a value from 0.5 to 10 seconds (default 3 seconds). Toggling the switch off or clicking "Simulate Loading" starts the timer; clicking again restarts it. Re-enabling the switch keeps the skeleton in view. The preview area retains its original height before and after the switch. The full effect of the login form and account list can be experienced in [Auth](../Auth/).

When you need a skeleton, import `Load/skeleton.js` separately. It only creates nodes during the wait; styles control line height, spacing, and color. Cached content is displayed directly. The skeleton loads together with the view that uses it, avoiding a separate download of the placeholder component while waiting.

```js
import skeleton from './ui/Load/skeleton.js'
import { lazyView } from './ui/lazyMount/_.js'
import { loadDefault } from './ui/preload/_.js'

const loadForm = loadDefault(() => import('./form.js'))
const drop = lazyView(host, loadForm, (form) => form(host), {
  pending: skeleton(2, 'SkeletonForm')
})
```

`skeleton(rows, cls)` generates horizontal skeletons by row count, creating at most 12 rows for long lists. Use `SkeletonForm` for forms to additionally reserve space for a submit button. The default line height is 52 px and the spacing is 14 px; adjust them with `--skeleton-height` and `--input-gap` respectively. Lists and placeholder areas should share the same maximum height. For operations where content dimensions cannot be predicted, continue using the circular loader.

## Style class descriptions

- `.Load`: A default `24x24px` circular loading indicator.
- `.Load.Sm`: A compact `16x16px` inline or button-sized indicator.
- `.Load.Big`: A prominent `36x36px` loading indicator.
- `.LoadBox` centers the loading animation within the content area, with a default minimum height of `120px`.
- `.LoadBox.LoadFloat` displays the loading animation in the center of the viewport, suitable for the stage where the modal code has not yet finished downloading and no modal container exists in the page yet. It does not block clicks.
