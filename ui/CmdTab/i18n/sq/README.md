# Paneli i ndërkalimit të komandave nga burime të shumta

Panel paraqitjeje i komandave të ndërparuara që kombinojnë `Tab`, `Select`, `Code` dhe `store`, me mbështetje për opsione rrëzuese të çmontuara brenda titujve të tabave, lidhje në kohë reale me daljen e komandave dhe ruajtje të përhershme të parapëlqimeve lokale.

## Shembull përdorimi

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Në rrjet'
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Lokal'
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

## Parametrat dhe kthimet

- `dom`: nyja pritëse ku lidhet përbërësi
- `tab_li`: Listë tuplash tab `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, ku `opt_li` është listë tuplash `[[value, label, meta?], ...]`
- `active_val`: vlera e çelësit i tabit të aktivizuar paraprakisht
- `store_key`: emri opsional i çelësit për ruajtjen e përzgjedhjes së tabave
- Kthen `[setLabels, refresh, unmount]`: përditësimi dinamik i titujve të tabave, rifreskimi i detyruar i përmbajtjes së komandave dhe funksioni i pastrimit gjatë çmontimit
