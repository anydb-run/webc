# Stiùireadh airson taisbeanadh a sgrìobhadh agus debugadh

Tha gach co-phàirt a’ toirt a-steach ro-shealladh neo-eisimeileach fo `ui/<Comp>/demo/`, le ceangal niallasach ri beulaibh an t-siostaim agus iomchaidheachd ioma-chànanach, gus debugadh fa-leth agus dearbhadh fèin-obrachail sa bhrabhsair a dhèanamh nas fhasa.

## 1. Riaghailtean airson taisbeanadh a sgrìobhadh (`ui/<Comp>/demo/`)

- Faodaidh an sgrìobhainn-inntrigidh `demo/_.js` gnìomh glan `(dom) => unmount` a-mach; nuair a thèid aonachadh a thoirt air falbh, cleachd `$unRoot(wrap, [...])` gus na co-phàirtean, fo-sgrìobhaidhean `i18n` agus nódan DOM a ghlanadh.
- Sgrìobh teacsa an taisbeanaidh ann an `demo/i18n/zh/_.nt` agus ùraich e air an àite tro `$i18n` (tha e toirmisgte sreathan cainn nàdarra a chruadachadh, agus chan fhaodar `_.nt` a’ cho-phàirt fhèin a ath-chleachdadh thar chriosan nuair nach eil `demo/i18n/` ann).
- Airson cruth còmhagach coitcheann, bu chòir [ui/_demo](../../ui/_demo/_.js) (leithid `DemoRow`, `DemoCol`, `DemoMsg`) a ath-chleachdadh an toiseach; sgrìobh stoidhlichean sònraichte do thaisbeanadh a’ cho-phàirt ann an `demo/_.styl`. Tha e toirmisgte spàsachd, cùl-raon no frèam airson taisbeanadh a sgrìobhadh air ais a-steach do `_.styl` a’ cho-phàirt fhèin.
- Tha e toirmisgte `@import '../_.styl'` no `@import` thar cho-phàirtean a sgrìobhadh ann an `demo/_.styl`; feumar an co-phàirt a thathar a’ taisbeanadh agus na co-phàirtean eisimeileach a thoirt a-steach tro `import` ann an JS.
- Cleachd dàta samhlachail gus staid phrìomhail agus eadar-obrachaidhean àbhaisteach a thaisbeanadh, agus seachain eileamaidean dùbailte no neo-riatanach:
  - Na sgrìobh ainm a’ cho-phàirt, earrannan fada de mhìneachadh, no putan eadar-ghluasaid cànain «Sìonais / English» a-rithist san taisbeanadh
  - Tha [I18n](../../ui/I18n/) air a chur a-steach mar-thà ann am bàr-mullach an làraich; nuair a bhios tu a’ debugadh co-phàirt shònraichte le `bun dev <Comp>`, cuiridh [dev.js](../../pkg/cli/src/cmd/dev.js) gluasaiche cànan coitcheann ris gu fèin-obrachail san oisean gu h-àrd air an taobh deas
  - Feumar co-phàirtean seòrsa bogsa-modal (leithid [Box](../../ui/Box/)) a thionndadh air le briogadh air putan; na leig leotha fosgladh gu fèin-obrachail nuair a thèid an ceangal, oir chuireadh sin bacadh air an duilleag gu lèir

## 2. Òrdughan debugaidh ionadail

- Tòisich ro-shealladh làraich taisbeanaidh na leabharlainn gu lèir (nuair a chuirear co-phàirtean no earrannan ùra ri `ui/` no a thèid an atharrachadh, thèid an clàr-innse a thogail a-rithist agus ùrachadh theas gu fèin-obrachail):

```sh
bun dev
```

- Tòisich ro-shealladh sgarraichte airson co-phàirt shònraichte (a’ toirt taic do HMR agus ùrachadh teas earrannan):

```sh
bun dev Copy
```

- Faighinn chun `http://127.0.0.1:3000` sa bhrabhsair (cleachd `127.0.0.1` seach `localhost`).

## 3. Liosta-sgrùdaidh airson dearbhadh sa bhrabhsair

- Sgrùdaich nach eil mearachdan 4xx/5xx no eabhlaidhean sgriopt anns an consol no ann an iarrtasan lìonraidh.
- Air deasg (`1280x800`) agus air gluasadair (`390x844`), cha bu chòir bàr-sgrolaidh còmhnard no sàrachadh sam bith a bhith ann.
- Nuair a thèid cànan eile a thaghadh (leithid Sìonais / Beurla / Seapanais / Arabais RTL), bu chòir tiotal an taisbeanaidh, na putanan agus teacsa na staid ùrachadh gu co-òrdanaichte air an àite.
- Bu chòir tabaichean, taghadh fo-bhùird, fosgladh agus dùnadh bogsa-modal le Esc/nochdadh, fios air ais copachaidh, sgrìonadh lorgaidh agus seòladh le meur-chlàr uile obrachadh gu ciallach.
- Bu chòir oirneanan liostaichean cairtean, bogsaichean-inntrigidh, bogsaichean-còd agus putanan-samhla a bhith co-thaobhaichte, gun teacsa air a chunntadh no air a roinn thar loidhnichean.
