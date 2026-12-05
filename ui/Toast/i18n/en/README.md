# Stacked Lightweight Toast Notifications (Normal & Error States)

Displays dismissible or auto-expiring toast messages stacked in the top-right corner of the screen. Compatible with Web and Lynx.

## Usage Example

```js
import { toast, toastErr } from './Toast/_.js'

toast('Changes saved', 3)
toastErr('Network request failed')
```

## Parameters & Exports

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: shows a toast and returns a `close()` function; when `timeout_s = 0`, it does not auto-dismiss
- `toastErr(msg_or_render, timeout_s = 5, dom)`: shows a toast with red error styling
- Default export is the same as `toast`
