# Co-phàirt rannsachaidh a’ phanail àitheantan uile-choitchinn

Putan rannsachaidh cruinn le glainne reòite, còmhla ri pannal sìolaidh a thogas suas, a’ toirt taic do na h-ath-ghoiridean `/` agus `Cmd+K`, roghnachadh suas is sìos leis a’ mheur-chlàr, agus cruth-tìre fèin-fhreagarrach do mheur-chlàr bog air innealan gluasadach.

## Eisimpleir cleachdaidh

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Lethbhreac den cho-phàirt le aon bhriogadh', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Paramadairean agus às-phortaich

- An t-às-phortadh bunaiteach `Search(dom, listGet, pop_dom, onPick)`: cuiridh e am putan rannsachaidh agus na h-ath-ghoiridean uile-choitchinn an sàs, agus tillidh e `unmount()`
- An t-às-phortadh ainmichte `searchOpen(pop_dom, listGet, onPick, onClose)`: togaidh e am pannal rannsachaidh sa bhad agus tillidh e gnìomh dùnaidh
- `listGet`: gabhaidh e ri sreath no ri gnìomh sioncronach/neo-shioncronach a thilleas liosta de `[name, brief, href?]`
