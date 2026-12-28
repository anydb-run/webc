# Keyboard Input State Detection & Accessibility Activation

Provides editable input element detection and Enter / Space keyboard activation binding for use with custom buttons and global shortcuts.

## Key Integration Points

When integrating keyboard activation for custom controls, use `onKeyTap(el, fn)` to bind the Enter and Space keys, and call the returned unbind function when removing the binding. Native buttons already have keyboard activation behavior. For page-level shortcuts, you can first use `isEditable(event.target)` to exclude text inputs.

## Usage Example

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Exported API

- `isEditable(el)`: Checks whether a node is an `INPUT`, `TEXTAREA`, `SELECT`, or editable region
- `onKeyTap(el, fn)`: Binds `Enter` and `Space` key triggers to a non-native button node and returns an unbind function

## Lists, grids, and tabs

- `verticalStep(event)` returns `-1` for the Up key and `1` for the Down key.
- `horizontalStep(event, root?)` handles the Left and Right keys according to the reading direction. It defaults to the document direction; when a container is passed, it determines direction from the container's actual writing direction.
- The two functions only prevent the default behavior of the corresponding arrow keys. For other keys, keys during IME composition, and events that have already been handled, they return `0`.
- `cycleIndex(index, delta, size)` cycles between the ends of a list with a step of `1` or `-1`. When nothing is selected, it starts from the first or last item; an empty list returns `-1`.
