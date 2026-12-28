# Co-phàirt soilleir tèarainte airson Markdown a thaisbeanadh

Tha e a' taisbeanadh teacsa Markdown mar nòd rèiteachaidh air clàr gun chrìoch, a' sgrios phròtacalan ceangail chunnartach agus a' cur blocaichean-còda `Code` agus putanan lethbhreac a-steach.

## Prìomh phuingean ceangail

Cuir a-steach cùis agus teacsa Markdown gus a' chuid a-staigh a shealltainn; thèid bloigean-còd agus putanan copachaidh a chur ann leis an earrann. Ma tha an neach-gairm air HTML stèidhichte a dhèanamh mar-thà, cleachd `mdHydrate(root)` gus na bloigean-còd a ghabhail thar, agus seachain a' chuid a-staigh a thaisbeanadh a-rithist.

## Eisimpleir cleachdaidh

```js
const [setMd, unmount] = Md(host, '# Tiotal\n\nSusbaint phrìomhail')
```

Thèid teacsa-còd a shealltainn sa bhad. Nuair a thèid bloig-còd a lorg, thèid `Code` agus `Copy` a luchdadh; rè an dàimheil, nochdaidh `Load` beag san oisean gu h-àrd air làimh dheas. Fiù 's ma dh'fhàillig an luchdachadh, faodar teacsa a thaghadh le làimh fhathast. Cruthaich roghainnean taisbeanaidh le `mdOptions()` bho [markdown](https://webc.site/zh/ui/markdown), agus cuir iad dhan cheathramh paramadair. Gairm `setMd(next_md, next_opt)` gus an susbaint a ùrachadh, agus `unmount()` nuair a thathar a' toirt air falbh.

## Paramadairean agus às-tharraingean

- Tha an às-mhalairt àbhaisteach `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` a' cur cùis an sgrìobhainn ann agus a' tilleadh `[setMd, unmount]`. Gairm `setMd(next_md, next_opt)` gus a' chuid a-staigh agus na roghainnean a chur an àite.
- Faodar `codeMount(host, code, lang)` a chleachdadh gus bloigean-còd a dhèanamh sa chùis fhèin. Is e `host` an nod-àiteachair airson a' bhloig-còd, `code` an teacsa-còd, agus `lang` comharra chànan a' chuibhle-còd. Bithidh an dàrna earrann den luach-tilleadh na ghnìomh-toirt air falbh. Ma thèid a fhàgail às, cleachdar an `Code` togte agus am putan copachaidh.
- Ghabhas `opt` ri roghainnean taisbeanaidh bho [markdown](https://webc.site/zh/ui/markdown), nam measg `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` agus `font_url`.
- Gheibhear an t-ais-ghairm roghnach `onTitle(title)` tiotal ìre-aon a' chiad loidhne gu h-urram aig an toiseach agus gach turas a thathar a' cur a' chuid a-staigh an àite. Mura h-eil tiotal ann, gheibhear sreath fhalamh. Faodar a chleachdadh gu dìreach gus tiotal fuar-thaibhse a ùrachadh.
- Mura h-eil ach an tiotal agus an meata-dàta ri leughadh, tog `mdBrief` a-steach bho `@webc.site/ui/markdown.js` gus stoidhlichean an earraim a sheachnadh bho bhith a' luchdachadh.
- Às-mhalairt ainmichte `mdSplit(md_text = '')`: tog a' chiad thiotal `# ` a-mach mar mhìneachadh, agus till `[brief, body, meta]`.
- Às-mhalairt ainmichte `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: taisbean an susbaint gu dìreach dhan nod a chaidh a shònrachadh agus till gnìomh glanaidh.
- Export le ainm `mdHydrate(root)`: cuir còmhdach gu fèin-obrachail timcheall air bloighean-còd `pre.MdCode` airson renderadh statach, cuir putan `Copy` air dòigh airson copachadh, agus till an gnìomh dì-cheangail
