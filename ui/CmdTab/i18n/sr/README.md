# Панел за алтернирање команди из више извора

Композитни панел за приказ команди који комбинује `Tab`, `Select`, `Code` и `store`, са уграђеним падајућим опцијама у насловима табова, синхронизацијом излаза команди у реалном времену и перзистентношћу локалних подешавања.

## Пример употребе

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'На мрежи',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Локално',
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

## Параметри и вредности поврата

- `dom`: чвор домаћина за монтирање
- `tab_li`: листа туплова таб-ова `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, где је `opt_li` `[[value, label, meta?], ...]` — листа туплова
- `active_val`: подразумевана вредност активације таба
- `store_key`: опционални кључ за перзистентност изабраног таба
- Враћа `[setLabels, refresh, unmount]`: динамичко ажурирање наслова табова, приморно освежавање садржаја команди и функција чишћења при уклањању
