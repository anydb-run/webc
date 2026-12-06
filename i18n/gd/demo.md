# Stiùireadh airson taisbeanaidhean a sgrìobhadh agus a dheasachadh

Tha gach co-phàrt a' cumail ro-shealladh neo-eisimeileach fo `ui/<Comp>/demo/`, gun cheangal sam bith air cùl-taobh, gus deasachadh fa-leth agus dearbhadh fèin-obrachail sa bhrabhsair a dhèanamh nas fhasa.

## 1. Riaghailtean sgrìobhadh taisbeanaidhean (`ui/<Comp>/demo/`)

- Tha am faidhle-inntrigidh `demo/_.js` a' às-mhalairt gnìomh glan `(dom) => unmount` a ghlanas an co-phàirt agus fo-sgrìobhaidhean thachartasan nuair a thèid a dhì-cheangal.
- Sgrìobhar stoidhleachadh an taisbeanaidh ann an `demo/_.styl`; chan fhaodar astaran, cùl-raointean no frèaman airson taisbeanadh a chur a-steach do `_.styl` a' cho-phàirt fhèin.
- Chan fhaodar `@import '../_.styl'` no `@import` eadar cho-phàirtean a sgrìobhadh ann an `demo/_.styl`; feumar an co-phàirt a thathar a' taisbeanadh agus na co-phàirtean eisimeileach a thoirt a-steach tro `import` JS.
- Cleachd dàta meallta gus prìomh staid agus eadar-obrachaidhean àbhaisteach a shealltainn, agus seachna eileamaidean dùbailte:
  - Na h-aithris ainm a' cho-phàirt, mìneachaidhean fada no putan eadar-ghluasad cànain 「Sìonais / English」 a-rithist san demo
  - Tha bàr-mheadhain an làraich a' cumail [I18n](../../ui/I18n/) air a chur ri chèile; nuair a bhios deasachadh aon cho-phàirt le `bun dev <Comp>`, cuiridh [dev.js](../../pkg/cli/src/cmd/dev.js) roghnaiche cànan cruinneil san oisean gu h-àrd air an taobh deas gu fèin-obrachail
  - Feumar co-phàirtean seòrsa bogsa-modal (leithid [Box](../../ui/Box/)) a thogal le briogadh air putan; na leig leotha fosgladh gu fèin-obrachail nuair a thèid an ceangal, oir chuireadh sin bacadh air an duilleag gu lèir

## 2. Òrdughan deasachaidh ionadail

- Tòisich ro-shealladh làrach taisbeanaidh a' phasgain gu lèir:

```sh
bun dev
```

- Tòisich ro-shealladh aon cho-phàirt air leth (le taic do HMR agus ùrachadh teirmean blàth):

```sh
bun dev Copy
```

- Cleachd an aon seòladh sa bhrabhsair: `http://127.0.0.1:3000` (cleachd `127.0.0.1` seach `localhost`).
- Às dèidh fo-thasglainnean co-phàirtean ùra a chur ris no a thoirt air falbh fo `ui/`, feumar `bun dev` a thòiseachadh a-rithist gus tasglann nan co-phàirtean a sgrùdadh a-rithist.

## 3. Liosta-sgrùdaidh dearbhaidh sa bhrabhsair

- Dearbhaich nach eil 4xx/5xx no mearachdan sgriobt anns an consol no ann an iarrtasan lìonraidh.
- Air an deasg (`1280x800`) agus air gluasadair (`390x844`), cha bu chòir sligean-sgroladh còmhnard a bhith ann.
- Bu chòir dha tabaichean, roghnaichean tuiteamach, fosgladh pop-up agus dùnadh le Esc/noiseal, fiosrachadh copaidh, sgrìonadh lorgaidh agus seòladh le clàr-làimhe a bhith a' gnìomhachadh gu ceart.
- Bu chòir oirneachan liostaichean cairtean, bogsaichean-inntrigidh, bogsaichean-còd agus putanan-sìomhaidh a bhith co-shìnte, gun teacsa air a phutadh no air a roinn thar loidhnichean.
