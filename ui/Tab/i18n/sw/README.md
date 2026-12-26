# Kipengele cha kubadilisha tab (kinalounga mkono pembe zilizopindika zisizo na mboyo na uhifadhi wa kudumu)

Kijenzi cha mstari wa tabu cha mitandaa nyingi, kinachounga mkono ubadilishaji safi wa urambazaji, uchoraji wa tabu za kibinafsi, na maoni ya tabu yenye pembe zilizopindwa zenye paneli za maudhui bila mwinilo.

Ikiwa unahitaji mkoba wa lebo zenye mstari mfupi chini tu, tumia [TabLine](https://webc.site/zh/ui/TabLine). Viambatavi viwili vinashiriki hali ya kuchaguliwa na matumizi ya kibodi. Vitufe vya mwelekeo wa kushoto na kulia vinabadilisha kwa mzunguko, huku `Home` na `End` vikipeleka kwenye mwanzo na mwisho.

## Vipengele muhimu vya kuunganisha

Kila kipengele kinapaswa kutoa angalau thamani na lebo. Unapohitaji maudhui ya kipekee, pitisha `renderPanel(panel)` na `labelRender(button)`. `setVal(value)` huzindua `onChange(value)` chaguo-msingi thamani inapobadilika; iwapo unataka usawa wa kiolesura pekee, tumia `setVal(value, false)`. Unapofuta, ita `unmount()`.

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
- Paramita ya sita, `lazy`, ni `false` chaguo-msingi. Ikiwa `true` itapitishwa, kila paneli inapochaguliwa mara ya kwanza ndipo `renderPanel` hutekelezwa; ukitoka na kurudi, maudhui yaliyoandikwa yatabaki. Unapohitaji kupakia kwa njia isiyo ya moja kwa moja, kizindua cha paneli kinaweza kurudisha moja kwa moja utendaji wa kusafisha wa [lazyMount](../lazyMount/).
- Inarudisha `[setVal, setLabels, unmount]`: fainksi ya kubadilisha kwa nguvu, fainksi ya kusasisha maandishi ya tabu kwa mujibu wa nafasi `setLabels([label, ...])` na fainksi ya safisha
