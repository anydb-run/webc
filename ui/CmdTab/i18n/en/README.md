# Multi-source command switcher panel

A composite command display panel combining `Tab`, `Select`, `Code`, and `store`, supporting dropdown options embedded in tab titles, real-time command output synchronization, and persistent local preferences.

## Usage example

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    ['online', 'Online', ['cdn.jsdelivr.net'], (h) => 'import ... ' + h, 'js', 'cdn_key'],
    ['local', 'Local', ['bun', 'npx'], (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box', 'sh', 'pm_key']
  ],
  'online',
  'tab_key'
)
```

## Parameters and return values

- `dom`: The host node to mount to
- `tab_li`: A list of tab tuples `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`
- `active_val`: The key value of the default active tab
- `store_key`: Optional key name for persisting the selected tab
- Returns `[setLabels, refresh, unmount]`: Functions for dynamically updating tab titles, forcibly refreshing command content, and cleanup on unmount
