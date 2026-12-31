# Co-phàirt soilleir tèarainte airson Markdown a thaisbeanadh

Tha e a' taisbeanadh teacsa Markdown mar nòd rèiteachaidh air clàr gun chrìoch, a' sgrios phròtacalan ceangail chunnartach agus a' cur blocaichean-còda `Code` agus putanan lethbhreac a-steach.

## Prìomh phuingean ceangail

Cuir a-steach cùis agus teacsa Markdown gus a' chuid a-staigh a shealltainn; thèid bloigean-còd agus putanan copachaidh a chur ann leis an earrann. Ma tha an neach-gairm air HTML stèidhichte a dhèanamh mar-thà, cleachd `mdHydrate(root)` gus na bloigean-còd a ghabhail thar, agus seachain a' chuid a-staigh a thaisbeanadh a-rithist.

## Eisimpleir cleachdaidh

```js
const [setMd, unmount] = Md(host, '# Tiotal\n\nSusbaint phrìomhail')
```

Thèid teacsa-còd a shealltainn sa bhad. Nuair a thèid bloig-còd a lorg, thèid `Code` agus `Copy` a luchdadh; rè an dàimheil, nochdaidh `Load` beag san oisean gu h-àrd air làimh dheas. Fiù 's ma dh'fhàillig an luchdachadh, faodar teacsa a thaghadh le làimh fhathast. Cruthaich roghainnean taisbeanaidh le `mdOptions()` bho [markdown](https://webc.site/zh/ui/markdown), agus cuir iad dhan cheathramh paramadair. Gairm `setMd(next_md, next_opt)` gus an susbaint a ùrachadh, agus `unmount()` nuair a thathar a' toirt air falbh.

## Iomadh diagram srutha san aon sgrìobhainn

Sgrìobh gach diagram fa leth ann am bloca-còd `mermaid`. Brosnaichidh a' chiad diagram luchdadh sìos an t-inneal-taisbeanaidh, agus cleachdaidh na diagraman eile an aon luchdadh. Fhad 's a tha e a' feitheamh, nochdaidh [Load](../Load/) far a bheil gach diagram. Cha luchdaich aithisgean gun diagram srutha an t-inneal-taisbeanaidh.

Mar eisimpleir, faodaidh an dà diagram a leanas an aon àireamhan nód a chleachdadh gun bhuaidh air a chèile.

```mermaid
flowchart LR
  A[Deasaich an t-artaigil] ==>|Glèidh| B[Gin an duilleag]
```

```mermaid
graph LR
  A[Fosgail an duilleag] ==>|Luchdadh a rèir feum| B[Taisbean an diagram srutha]
```

Nuair a theipeas air muimhle luchdadh, nach eil an seòrsa diagram air a thaic, no nach eil nód sam bith san diagram, cum an còd tùsail a tha a' freagairt ris. Às dèidh an t-susbaint phrìomhach a ùrachadh no a' cho-phàirt a dhì-stàladh, cha sgrìobh obair-luchdaidh sheann an t-susbaint ùr a-rithist.

## Paramadairean agus às-tharraingean

- Tha an às-mhalairt àbhaisteach `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` a' cur cùis an sgrìobhainn ann agus a' tilleadh `[setMd, unmount]`. Gairm `setMd(next_md, next_opt)` gus a' chuid a-staigh agus na roghainnean a chur an àite.
- Faodaidh `codeMount(host, code, lang)` blocaichean-còd a shònrachadh gu pearsanta. Is e `host` an nód àiteachair airson a' bhloca-còd, is e `code` teacsa a' chòd, agus is e `lang` comharra chànan a' bhloca-còd. Thèid an dàrna eileamaid den luach tilleadh a chleachdadh mar ghnìomh dì-stàlaidh. Ma chuirear an call-a-steach seo a-steach, gabhaidh e os làimh a h-uile bloca-còd, a' gabhail a-steach diagraman srutha.
- Ghabhas `opt` ri roghainnean taisbeanaidh bho [markdown](https://webc.site/zh/ui/markdown), nam measg `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` agus `font_url`.
- Gheibhear an t-ais-ghairm roghnach `onTitle(title)` tiotal ìre-aon a' chiad loidhne gu h-urram aig an toiseach agus gach turas a thathar a' cur a' chuid a-staigh an àite. Mura h-eil tiotal ann, gheibhear sreath fhalamh. Faodar a chleachdadh gu dìreach gus tiotal fuar-thaibhse a ùrachadh.
- Mura h-eil ach an tiotal agus an meata-dàta ri leughadh, tog `mdBrief` a-steach bho `@webc.site/ui/markdown.js` gus stoidhlichean an earraim a sheachnadh bho bhith a' luchdachadh.
- Às-mhalairt ainmichte `mdSplit(md_text = '')`: tog a' chiad thiotal `# ` a-mach mar mhìneachadh, agus till `[brief, body, meta]`.
- Às-mhalairt ainmichte `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: taisbean an susbaint gu dìreach dhan nod a chaidh a shònrachadh agus till gnìomh glanaidh.
- Tha `mdHydrate(root)` air a às-mhalairt le ainm: luchdaichidh e an t-inneal-taisbeanaidh agus putanan lethbhreac airson diagraman srutha agus blocaichean-còd àbhaisteach ann an duilleagan statach. Nì an gnìomh dì-stàlaidh a thilleas e na nódan tùsail air ais.
