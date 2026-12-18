# Kipengele cha utafutaji cha kibao cha amri cha jumla

Kitufe cha utafutaji cha duaradufu chenye kioo cha kung'aa, kilichosawazishwa na paneli ya kuchuja inayojitokeza, kinachoidhinisha vipindi vya ufunguo vya `/` na `Cmd+K`, kukisasisha chanzo cha data za utafutaji kiotomatiki bila kupakia upya wakati wa kubadilisha lugha, kuchagua kwa upande wa juu na chini kwa kibodi, na mpangilio unaobadilika kulingana na kibodi ya programu kwenye vifaa vya mkononi.

## Mfano wa matumizi

```js
// Njia ya kwanza: tangaza (lang) => mpakiaji wa orodha, wakati wa kubadilisha lugha data zitasasishwa kiotomatiki bila kupakia upya
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Njia ya pili: Inaishirikiana na $i18n kutuma kiotomatiki utendaji wa hivi karibuni uliopakuliwa (hufanya kazi mara moja wakati paneli iko wazi)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Vigezo na usafirishaji

- Kutoa kwa sasa `Search(dom, source, pop_dom, onPick)`: huweka kitufe cha utafutaji na mifungo ya haraka ya jumla, inarudisha `[setList, unmount]`, `setList(nextSource)` pia inapokea utendaji wa kuzawiria
- Kutoa kwa jina `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: huonyesha paneli ya utafutaji moja kwa moja na kurudisha utendaji wa kufunga
- `source(lang)`: utendaji wa kuzawiria unaorudisha orodha ya `[name, brief, href?]` au Promise; unapobadilisha lugha, hupigiwa tena kiotomatiki
