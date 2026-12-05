# Modal popup supporting backdrop, close button, and Esc dismissal

Centered frosted-glass modal overlay with customizable content and cleanup hook.

## Usage Example

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Hello Box')
  $add(card, title)
  return () => {}
})
```

## Parameters

- `render(card, boxClose)`: Mounts modal body into card and returns optional cleanup
- `dom`: Mount container, defaults to `$root()`
- `cls`: Extra class appended to `.Box` (such as `Wide`)
- `onClose`: Callback invoked after modal closes
- `closable`: Enables backdrop tap, close button, and `Esc` key, defaults to `true`
