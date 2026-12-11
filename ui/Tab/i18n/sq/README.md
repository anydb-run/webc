# Komponenti i kalimit të skedave (mbështet kënde konkevse të lëmuara dhe ruajtje)

Komponent i shiritit të skedave për platforma të ndryshme, që mbështet kalimin e thjeshtë të navigimit, skeda dinamike funksionale dhe pamje me skeda me kënde konkevse të lëmuara, të shoqëruara me panele përmbajtjeje.

## Shembull përdorimi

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

## Parametrat dhe vlerat e kthyera

- `dom`: nyja pritëse ku do të ngjitet
- `item_li`: Vargu i konfigurimit të etiketave `[[val, label, renderPanel?], ...]`, ku `label` mund të jetë varg ose funksion
- `active_val`: vlera e elementit të përzgjedhur si parazgjedhje
- onChange(val): Kthimi i thirrjes kur ndryshon elementi i përzgjedhur
- `store_key`: emri opsional i çelësit për ruajtjen e përhershme në `localStorage`
- Kthen `[setVal, setLabels, unmount]`: funksioni për kalimin aktiv, funksioni për përditësimin në vend të tekstit të etiketave dhe funksioni i pastrimit
