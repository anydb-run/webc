# Pure CSS loading animation

Simply importing `Load` is enough to display the circular loading animation. If the page has already imported `Lg`, it inherits its color scheme and glass background; you can also use `--c-load` to set the ring color. The component automatically adapts to the system's reduce-motion setting and requires no JS at runtime.

## Key Integration Points

Place the `Load` node in the waiting area. When a request begins, set the container's `aria-busy`. Once finished, remove the indicator and restore the state. Use `Load Sm` inside the button and also set the native `disabled` attribute; the caller controls when to re-enable it.

## Usage examples

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Style class descriptions

- `.Load`: A default `24x24px` circular loading indicator.
- `.Load.Sm`: A compact `16x16px` inline or button-sized indicator.
- `.Load.Big`: A prominent `36x36px` loading indicator.
- `.LoadBox` centers the loading animation within the content area, with a default minimum height of `120px`.
- `.LoadBox.LoadFloat` displays the loading animation in the center of the viewport, suitable for the stage where the modal code has not yet finished downloading and no modal container exists in the page yet. It does not block clicks.
