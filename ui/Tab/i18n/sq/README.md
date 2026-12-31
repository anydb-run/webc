# Komponenti i kalimit të skedave (mbështet kënde konkevse të lëmuara dhe ruajtje)

Komponent i shiritit me taba për platforma të ndryshme, që mbështet kalimin e thjeshtë të navigimit, renderimin e personalizuar të tabave dhe pamjen paçar me taba me kënde të rrumbullakosura dhe panele me përmbajtje.

Kur nevojitet vetëm shiriti me etiketa me vijë të shkurtër poshtë, përdorni [TabLine](https://webc.site/zh/ui/TabLine). Të dyja përdorin të njëjtën gjendje përzgjedhjeje dhe funksione tastiereje. Tastet e shigjetave majtas-djathtas kalojnë rrotullimisht ndërmjet etiketave, ndërsa `Home` dhe `End` i çojnë te etiketa e parë, respektivisht e fundit.

## Pika kryesore të integrimit

Çdo element duhet të përfshijë të paktën një vlerë dhe një etiketë. Kur nevojitet përmbajtje e personalizuar, kaloni gjithashtu `renderPanel(panel)` dhe `labelRender(button)`. Kur vlera ndryshon, `setVal(value)` aktivizon në mënyrë të parazgjedhur `onChange(value)`; për të sinkronizuar vetëm ndërfaqen, përdorni `setVal(value, false)`. Gjatë çmontimit, thirrni `unmount()`.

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
- Parametri i gjashtë, `lazy`, është `false` në mënyrë të parazgjedhur. Kur kalohet `true`, `renderPanel` ekzekutohet vetëm kur një panel përzgjidhet për herë të parë; kur përdoruesi largohet dhe kthehet, përmbajtja e futur ruhet. Për ngarkim asinkron, funksioni kthyes i panelit mund të kthejë drejtpërdrejt funksionin e pastrimit të [lazyMount](../lazyMount/).
- Kthen `[setVal, setLabels, unmount]`: funksion për kalimin aktiv, funksion për të përditësuar tekstin e tabave sipas pozicionit `setLabels([label, ...])` dhe funksion pastrimi.
