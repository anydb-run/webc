# Kipengele cha kubadilisha tab (kinalounga mkono pembe zilizopindika zisizo na mboyo na uhifadhi wa kudumu)

Kijenzi cha mstari wa tabu cha mitandaa nyingi, kinachounga mkono ubadilishaji safi wa urambazaji, uchoraji wa tabu za kibinafsi, na maoni ya tabu yenye pembe zilizopindwa zenye paneli za maudhui bila mwinilo.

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
- `item_li`: orodha ya usanifu wa tabu `[[val, label, renderPanel?, labelRender?], ...]`, `label` ni mfululizo wa herufi daima, `labelRender(btn)` hutumika kuweka maudhui ya kibinafsi ndani ya kitufe
- `active_val`: thamani ya chaguo-msingi ya kipengele kilichochaguliwa
- `onChange(val)`: funksi ya kurudishiwa ya kubadilika kwa kipengele kilichochaguliwa
- `store_key`: jina la ufunguo la uhifadhi mahali paano kwenye `localStorage` (chaguo)
- Inarudisha `[setVal, setLabels, unmount]`: fainksi ya kubadilisha kwa nguvu, fainksi ya kusasisha maandishi ya tabu kwa mujibu wa nafasi `setLabels([label, ...])` na fainksi ya safisha
