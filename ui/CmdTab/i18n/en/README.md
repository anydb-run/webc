# Multi-source command switcher panel

A composite command display panel combining `Tab`, `Select`, `Code`, and `store`, supporting dropdown options embedded in tab titles, real-time command output synchronization, and persistent local preferences.

## Integration Essentials

Each tab must provide `renderCmd(value)`, returning the command string for the current option. Pass an empty list when there are no dropdown options. Tabs and dropdowns each use independent storage keys. After external parameters change, call `refresh()` to recalculate the command; call `unmount()` on unmount.

## Usage example

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Online',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Local',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## Parameters and return values

- `dom`: The host node to mount to
- `tab_li`: tab tuple list `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, where `opt_li` is a `[[value, label, meta?], ...]` tuple list
- `active_val`: The key value of the default active tab
- `store_key`: Optional key name for persisting the selected tab
- Returns `[setLabels, refresh, unmount]`: Functions for dynamically updating tab titles, forcibly refreshing command content, and cleanup on unmount
