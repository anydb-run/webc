# Cydrann chwilio panel gorchmynion cyffredinol

Botwm chwilio crwn gwydr gwlân gyda phanel hidlo ymddangosiadol, yn cefnogi bysellau byr `/` a `Cmd+K`, dewis i fyny ac i lawr â'r bysellfwrdd, a chynllun addasol bysellfwrdd meddal symudol.

## Enghraifft defnydd

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Copïo cydran mewn un clic', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Paramedrau ac allforion

- Allforiad rhagosodedig `Search(dom, listGet, pop_dom, onPick)`: mowntio botwm chwilio a bysellau byr cyffredinol, gan ddychwelyd `unmount()`
- Allforiad enwedig `searchOpen(pop_dom, listGet, onPick, onClose)`: agor y panel chwilio yn uniongyrchol a dychwelyd ffwythiant cau
- `listGet`: yn cefnogi arae neu ffwythiant cydamserol/anghydamserol sy'n dychwelyd rhestr `[name, brief, href?]`
