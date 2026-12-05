# Cross-platform tab switcher with optional panels and persistence

Functional tab bar supporting both nav-only tabs and paired panel views on Web and Lynx.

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

## Parameters & Return

- `dom`: Host container node
- `item_li`: Tab definitions `[[val, label, renderPanel?], ...]` where `label` may be string or `(btn) => unmount`
- `active_val`: Initial active value fallback
- `onChange(val)`: Callback fired when active tab changes
- `store_key`: Optional `localStorage` persistence key
- Returns `[setVal, unmount]`: Imperative setter and cleanup closure
