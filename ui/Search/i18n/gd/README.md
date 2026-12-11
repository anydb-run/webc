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

// Dòigh 2: Cleachd còmhla ri $i18n gus an liosta as ùire a chur a-mach gu gnìomhach (bidh e gu h-èifeachdach sa bhad fhad 's a tha am pannal fosgailte)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Paramadairean agus às-phortaich

- Tha `Search(dom, source, pop_dom, onPick)` air a às-mhalairt mar àbhaist: ceanglaichidh e putan an lorgaidh agus clàran-ama coitcheann, agus tillidh e `[setList, unmount]`
- Tha `searchOpen(pop_dom, source, onPick, onClose)` air a às-mhalairt le ainm: fosglaidh e pannal an lorgaidh gu dìreach agus tillidh e gnìomh dùnaidh
- `source`: a' toirt taic do `[name, brief, href?]` mar array liosta no `(lang) => list | Promise<list>` mar ghnìomh luchdaidh dinimigeach
