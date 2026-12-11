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

// Aðferð 2: Notið $i18n til að senda nýjasta listann virkt (tekur gildi samstundis meðan sprettiglugginn er opinn)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Stikar og útflutningur

- Sjálfgefinn útflutningur `Search(dom, source, pop_dom, onPick)`: Festir leitartakkinn og alhliða flýtileiðir, skilar `[setList, unmount]`
- Nafngreindur útflutningur `searchOpen(pop_dom, source, onPick, onClose)`: Opnar leitarsprettigluggann beint og skilar loka-falli
- `source`: Styður `[name, brief, href?]` listafylki eða `(lang) => list | Promise<list>` kvíkhleðslufall
