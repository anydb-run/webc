# Co-phàirt rannsachaidh a’ phanail àitheantan uile-choitchinn

Putan lorgaidh cruinn de ghloine-mhìleagairte le pannal-sgrìonaidh a' seinn a-mach, a' toirt taic do chlàran-ama `/` agus `Cmd+K`, ag ùrachadh tùs dàta an lorgaidh gu fèin-obrachail gun ùrachadh nuair a thèid cànan atharrachadh, taghadh suas is sìos le clàr-imeachd, agus leagan freagarrach airson meall-clàir bog air an t-siostam gluasadach.

## Eisimpleir cleachdaidh

```js
// Dòigh 1: Cuir a-steach (lang) => luchdaiche-liosta, ùraichidh an dàta gu fèin-obrachail gun ùrachadh nuair a thèid cànan atharrachadh
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Dòigh 2: A' cleachdadh $i18n gus an gnìomh luchdachaidh as ùire a phutadh gu h-aghaidh (bidh e gu h-èifeachdach sa bhad fhad 's a tha am pannal fosgailte)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Paramadairean agus às-phortaich

- Às-mhalairt àbhaisteach `Search(dom, source, pop_dom, onPick)`: ceanglaichidh e am putan-luirg agus iuchraichean goirid coitcheann, a tilleadh `[setList, unmount]`, agus gabhaidh `setList(nextSource)` ri gnìomh luchdachaidh cuideachd
- Às-mhalairt le ainm `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: fosgailidh e pannal-luirg sa bhad agus a' tilleadh gnìomh dùnaidh
- `source(lang)`: gnìomh luchdachaidh a thilleadh liosta `[name, brief, href?]` no Promise; thèid a ghairm a-rithist gu fèin-ghluasadach nuair a thèid cànan atharrachadh
