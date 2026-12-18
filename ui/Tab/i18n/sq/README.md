# Komponenti i kalimit të skedave (mbështet kënde konkevse të lëmuara dhe ruajtje)

Komponent i shiritit me taba për platforma të ndryshme, që mbështet kalimin e thjeshtë të navigimit, renderimin e personalizuar të tabave dhe pamjen paçar me taba me kënde të rrumbullakosura dhe panele me përmbajtje.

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
- `item_li`: varg konfigurimesh për taba `[[val, label, renderPanel?, labelRender?], ...]`, ku `label` është gjithmonë varg teksti, ndërsa `labelRender(btn)` përdoret për të vendosur përmbajtje të personalizuar brenda butonit.
- `active_val`: vlera e elementit të përzgjedhur si parazgjedhje
- onChange(val): Kthimi i thirrjes kur ndryshon elementi i përzgjedhur
- `store_key`: emri opsional i çelësit për ruajtjen e përhershme në `localStorage`
- Kthen `[setVal, setLabels, unmount]`: funksion për kalimin aktiv, funksion për të përditësuar tekstin e tabave sipas pozicionit `setLabels([label, ...])` dhe funksion pastrimi.
