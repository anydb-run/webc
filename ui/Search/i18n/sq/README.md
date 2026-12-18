# Komponenta e kërkimit në panelin e komandave globale

Butoni i kërkimit rrumbullakët me efekt xhami të turbullt, i shoqëruar me një panel filtrimi pop-up, mbështet shkurtesat `/` dhe `Cmd+K`, përditësimin automatik pa rifreskim të burimit të të dhënave të kërkimit gjatë ndërrimit të gjuhës, përzgjedhjen me shigjetat lart-poshtë dhe përshtatjen e layout-it me tastierën virtuale në pajisjet mobile.

## Shembull përdorimi

```js
// Mënyra 1: kaloni (lang) => ngarkues listash; gjatë ndërrimit të gjuhës, të dhënat përditësohen automatikisht pa rifreskim
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Mënyra e dytë: bashkë me $i18n, dërgoni aktivisht funksionin më të fundit të ngarkimit (hyn në fuqi menjëherë gjatë hapjes së panelit)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Parametrat dhe eksportet

- Eksporti parazgjedhor `Search(dom, source, pop_dom, onPick)`: ngarkon butonin e kërkimit dhe shkurtesat globale, kthen `[setList, unmount]`; `setList(nextSource)` pranon gjithashtu një funksion ngarkimi
- Eksporti me emërtim `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: hap drejtpërdrejt panelin e kërkimit dhe kthen funksionin e mbylljes
- `source(lang)`: funksion ngarkimi që kthen një listë `[name, brief, href?]` ose një Promise; ri-thirret automatikisht kur ndryshon gjuha
