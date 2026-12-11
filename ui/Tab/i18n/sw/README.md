# Kipengele cha kubadilisha tab (kinalounga mkono pembe zilizopindika zisizo na mboyo na uhifadhi wa kudumu)

Kipengele cha upau wa tab kinajibuwa kwenye majukwaa yote, kinachounga mkono ubadilishaji wa kuelekeza tu, tab zinazobadilika kwa njia ya vitendaji, na mtazamo wa tab wenye pembe zilizopindika zisizo na mboyo pamoja na paneli za maudhui.

## Mfano wa matumizi

```js
const [setVal, setLabels, unmount] = Tab(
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

## Vigezo na thamani zinazorudishwa

- `dom`: nodi ya mwenyeji ya kuunganishwa
- `item_li`: orodha ya mipangilio ya tabu `[[val, label, renderPanel?], ...]`, ambapo `label` inakubali mstari au funksi
- `active_val`: thamani ya chaguo-msingi ya kipengele kilichochaguliwa
- `onChange(val)`: funksi ya kurudishiwa ya kubadilika kwa kipengele kilichochaguliwa
- `store_key`: jina la ufunguo la uhifadhi mahali paano kwenye `localStorage` (chaguo)
- Rudisha `[setVal, setLabels, unmount]`：kitendaji cha kubadilisha kwa mkakati, kitendaji cha kusasisha maandishi ya lebo mahali pake na kitendaji cha saafishaji
