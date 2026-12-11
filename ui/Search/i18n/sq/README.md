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

// Mënyra 2: përdorni bashkë me $i18n për të dërguar aktivisht listën më të fundit (hyr menjëherë në fuqi ndërsa paneli është i hapur)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parametrat dhe eksportet

- Eksporti parazgjedhur `Search(dom, source, pop_dom, onPick)`: monton butonin e kërkimit dhe shkurtesat globale, kthen `[setList, unmount]`
- Eksporti me emërtim `searchOpen(pop_dom, source, onPick, onClose)`: shfaq drejtpërdrejt panelin e kërkimit dhe kthen funksionin e mbylljes
- `source`: mbështet vektor listash `[name, brief, href?]` ose funksion ngarkimi dinamik `(lang) => list | Promise<list>`
