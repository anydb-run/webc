# Almennt leitaríhlutur fyrir skipanaborðið

Hringlögur leitartakki úr frósíngleri samhjálpandi sprettiglugga síaþum, sem styður flýtileiðirnar `/` og `Cmd+K`, sjálfvirka uppfærslu leitargagnagrunns án endurhlaðningar við tungumálaskiptingu, val með örvum á lyklaborði og sjálfstillandi hönnun fyrir hugbúnaðarlyklaborð á farsímum.

## Notkunardæmi

```js
// Aðferð 1: Sendið inn (lang) => listahleðslufall; uppfærir gögnin sjálfkrafa án endurhlaðningar við tungumálaskiptingu
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Aðferð tvö: Nota $i18n til að ýta virkt nýjustu hleðslufallinu (gildir samstundis meðan leitartöflan er opin)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Stikar og útflutningur

- Sjálfgefin útflutningur `Search(dom, source, pop_dom, onPick)`: Festir leitarhnapp og algengt flýtileið, skilar `[setList, unmount]`, og `setList(nextSource)` tekur einnig við hleðslufalli
- Nafngreindur útflutningur `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: Opnar leitartöfluna beint og skilar lokunarfallinu
- `source(lang)`: Hleðslufall sem skilar listanum `[name, brief, href?]` eða Promise, og kallast sjálfkrafa aftur þegar tungumálið er skipt út
