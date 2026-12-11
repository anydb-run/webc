# Keyboard Input State Detection & Accessibility Activation

Provides editable input element detection and Enter / Space keyboard activation binding for use with custom buttons and global shortcuts.

## Usage Example

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Exported API

- `isEditable(el)`: Checks whether a node is an `INPUT`, `TEXTAREA`, `SELECT`, or editable region
- `onKeyTap(el, fn)`: Binds `Enter` and `Space` key triggers to a non-native button node and returns an unbind function
