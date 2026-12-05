# Tab Switching Component (with Optional Panels and Local Persistence)

Cross-platform tab bar component supporting pure navigation tab switching and tab views with content panels.

## Usage Example

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## Parameters and Return Values

- `dom`: Mount host node
- `item_li`: Tab configuration array `[[val, label, renderPanel?], ...]`, where `label` supports string or function
- `active_val`: Default selected item value
- `onChange(val)`: Callback on selected item change
- `store_key`: Optional `localStorage` persistence key name
- Returns `[setVal, unmount]`: Active switch function and cleanup function
