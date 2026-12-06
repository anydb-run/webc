# Almennt leitaríhlutur fyrir skipanaborðið

Hringlaga leitarhnappur úr frostuðu gleri ásamt sprettiglugga síunarpalls, styður flýtileiðirnar `/` og `Cmd+K`, val upp og niður með lyklaborði og uppsetningu sem aðlagast mjúku lyklaborði farsíma.

## Notkunardæmi

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Afrita íhlut með einum smelli', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Stikar og útflutningur

- Sjálfgefinn útflutningur `Search(dom, listGet, pop_dom, onPick)`: festir leitarhnappinn og altækar flýtileiðir og skilar `unmount()`
- Nafngreindur útflutningur `searchOpen(pop_dom, listGet, onPick, onClose)`: opnar leitarpallinn beint og skilar lokunarfalli
- `listGet`: styður fylki eða samstillt/ósamstillt fall sem skilar lista `[name, brief, href?]`
