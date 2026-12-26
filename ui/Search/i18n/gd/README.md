# Co-phàirt rannsachaidh a’ phanail àitheantan uile-choitchinn

Putan lorgaidh cruinn de ghloine-mhìleagairte le pannal-sgrìonaidh a' seinn a-mach, a' toirt taic do chlàran-ama `/` agus `Cmd+K`, ag ùrachadh tùs dàta an lorgaidh gu fèin-obrachail gun ùrachadh nuair a thèid cànan atharrachadh, taghadh suas is sìos le clàr-imeachd, agus leagan freagarrach airson meall-clàir bog air an t-siostam gluasadach.

## Prìomh phuingean ceangail

Fosgail am pannal gus clò-bhualadh a thòiseachadh. Luchdaichidh a' cho-phàirt an t-modail liosta-rannsachaidh agus an dàta aig an aon àm; re an ullachadh, nochdaidh `Load`, agus ma dh'fheàil e faodar feuchainn a-rithist. Nuair a thaghas tu toradh, gheibh `onPick(item)` an t-earrann slàn, agus bidh an tagradh a' toiseachadh seòladh. Ma tha thu airson am pannal fhosgladh aon turas a-mhàin, gairm `searchOpen` agus sàbhail an gnìomh-dhùnaidh a thilleas e.

## Eisimpleir cleachdaidh

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Ma thig an dàta bho dhìosdar a' cho-phàirt, faodar a dh'ionnsaughtadh sa bhad taobh a-staigh an fhreagairt-diosdaire. Nuair a dh'atharraicheas an cànan, gairm `init` a-rithist; ùraichidh am pannal a tha fosgailte na toraidhean leis an liosta ùr, agus cumaidh e an teacsa-rannsachaidh.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Nuair a chaidh an duilleag a dhùnadh, gluais `un_i18n()` an toiseach gus an fo-sgrìobhadh a-muigh a chur às, agus an uair sin gluais `unmount()` gus am pannal a dhùnadh agus na goirid-ghnìomhan a leigeil ma sgaoil.

## Paramadairean agus às-phortaich

- Gluais `Search(dom, pop_dom, onPick?)` gus a' phutanan-rannsachaidh agus na goirid-ghnìomhan a chur a-steach, agus tilleadh e `[init, unmount]`. Cleachd `init(sourceGet)` gus an gnìomh-luchdachaidh a shuidheachadh no atharrachadh.
- Às-tharraing air ainm `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: fosgail am pannal-rannsachaidh sa bhad agus tilley an gnìomh-dùnaidh
- Gabhaidh `sourceGet(lang, signal)` còd chànan agus comharra-sgrios roghnach, agus tilleadh e suidheachadh nan nì no Promise a gheibhear a-mach mar an suidheachadh. Tha gach nì mar `[name, brief, href?]`, is iad sin an t-ainm, geàrr-chunntas agus ceangal roghnach. Mura h-eil toradh ann, tilleadh `[]`. Nuair a thèid cànan atharrachadh, tùs-dàta atharrachadh no pannal a dhùnadh, cuiridh sin stad air an t-seann chomharra; chan eil toraidhean fadalach a' còmhdach na liosta ùire.
- Gabhaidh `onPick(item)` an nì iomlan a chaidh a thaghadh, agus chan eil luach-tilleadh a dhìth. Às dèidh don cho-phàirt a ghairm, dùinidh e am pannal sa bhad.
