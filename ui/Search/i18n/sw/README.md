# Kipengele cha utafutaji cha kibao cha amri cha jumla

Kitufe cha utafutaji cha mviringo chenye kioo cha kung'aa, kilichounganishwa na paneli ya kuchuja inayojitokeza; kinaunga mkono mifunguo ya upangilio ya `/` na `Cmd+K`, uchaguzi kwa mifundo ya juu na chini, pamoja na mpangilio unaozoea kibodi ya programu kwenye vifaa vya mkononi.

## Mfano wa matumizi

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Nakili kipengele kwa mbofyo mmoja', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Vigezo na usafirishaji

- Toleo la chaguo-msingi `Search(dom, listGet, pop_dom, onPick)`: huunganisha kitufe cha utafutaji na mifunguo ya upangilio ya jumla, na kurudisha `unmount()`
- Toleo lenye jina `searchOpen(pop_dom, listGet, onPick, onClose)`: hufungua paneli ya utafutaji moja kwa moja na kurudisha utendaji wa kufunga
- `listGet`: huunga mkono orodha au utendaji wa ulinganifu/asiinkroni unaorudisha orodha ya `[name, brief, href?]`
