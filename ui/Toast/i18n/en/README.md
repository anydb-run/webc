# Stacked toast notification bar with info and error variants

Displays stacked auto-dismissing or manually closable notifications on Web and Lynx.

## Usage Example

```js
import { toast, toastErr } from './Toast/_.js'

toast('Saved changes', 3)
toastErr('Request failed')
```

## Exports

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: Shows toast and returns `close()`, pass `0` to disable auto-dismiss
- `toastErr(msg_or_render, timeout_s = 5, dom)`: Shows error variant toast
- Default export aliases `toast`
