# webc

Siostam co-phàirtean gnìomhaichte gun bhun-sgòthan is sreath-innstrumaidean togail a tha a' sìneadh thar Web is Lynx.

Chumaidh gach co-phàirt a chòd tùsail, stoidhlichean, teachdaichean ioma-chànain is ionad ro-sheallaidh ann an fo-thaobh sgarach; sa chumantas togail, ghabhaidh e a-mach toraidhean ESM tùsail gun earrann npm a ghabhas a lorg, atharrachadh, no `import` tro URL air-loidhne.

Air bunait [oxc-parser](https://www.npmjs.com/package/oxc-parser), ath-sgrìobhaidh gairmean `$i18n` aig ùine togail gu leughadh pacaidean cànan a-rèir innleas suidheachaidh, a' ùrachadh teacsa an eadar-aghaidh anns an t-àite nuair a thèid cànan a thionndadh gun a bhith a' dèanamh ath-luchdachadh na duilleig.

Anns a' mhodh leasachaidh, luchdaichidh e teachdaichean a rèir iarrtair airson gach co-phàirt le taic airson ùrachadh teth; luchdaichidh pacaidean sgaoilidh sgarach an cànan co-fhreagarrach a rèir iarrtair airson gach co-phàirt; thogaidh togail shàith-làraich i a chur ri chèile a rèir cànan gu faidhlichean hash susbaint, le taghadh a phasgadh gu stòras naidheid no a sgrìobhadh gu fo-thaobh ionadail.

## A' cur a-steach

Cuir an t-innstruam loidhne-òrdugh gu h-àbhaisteach (feumar [Bun](https://bun.sh/) a chur a-steach an toiseach):

```sh
bun i -g @webc.site/cli
```

## A' cleachdadh

Cruthaich co-phàirt, tòisich ro-shealladh làrach taisbeanaidh, tog pacad co-phàirt sgarach ann an dà cheum is lùgh e air a' phròiseact chleachdaiche:

```sh
# A' cruthachadh creatach ùr airson co-phàirt
webc new Alert

# A' tòiseachadh ro-shealladh làrach taisbeanaidh nan co-phàirtean uile
webc dev

# A' tòiseachadh deuchainead sgarach aon cho-phàirt (taghadh: fosgail sreath deuchainead Lynx)
webc dev Copy --lynx

# A' chiad cheum: Tog co-phàirtean lorgach, gun earrann npm, gu dist/dl
webc dl

# An dàrna ceum: Bho dist/dl, tog pacad dà-ghluais airson iomradh URL air-loidhne is sgaoileadh npm gu dist/pub
webc pub

# Lùgh co-phàirtean is an dàimhean aca gun npm bho CDN no fo-thaobh ionadail gu src/ui (gun atharrachadh package.json)
webc add Copy Toast -o src/ui

# Tog cuidichean toraidh shàith-làraich is pacaidean cànan hash susbaint
webc build --target all
```

Faodaidh cuideachd an toradh togail an dàrna ceum a chur a-steach tro URL air-loidhne san brabhsair no ann an còd frònt:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Structar pacaidean

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): Innstruam loidhne-òrdugh a tha a' cur ris creatachadh, deuchainead, eadar-theangachadh, togail dà-cheum, lùgh gun npm, is rannsaich pacad shàith-làraich
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): Taisean cruth-sine còd abstrachaidh `$i18n`, sganadair earbsan a-steach, is deuchadair pacaidean cànan `.nt`
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): Stèidh ioma-chànain, busa croise eadar euslaintean, seirbheis airson duilleagan-àrda eile, is luchdadh-taisean dà-ghluais
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): Plugan [Rsbuild](https://rsbuild.dev/) is meadhan-dhàmh làrach taisbeanaidh a tha a' cur cunrtachadh ri cunnsaicean togail Web is [Lynx](https://lynxjs.org/)
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): Prìomh-eileamaidean brabhsair airson obrachadh nodan tùsail, in-bheilg stoidhlichean, ceangal tachartasan, clàr-sgriosail is bàr-sgroladh farsaing
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): Prìomh-eileamaidean noda a' dol a dh'ionnsaigh Lynx Element PAPI is dèideag dà-sreath eadar prìomh is cùl-raon
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): Èisrig airson luachan fhreagarrach le gnìomhan glan is prìomh-eileamaidean sreabhadh àrda

## Clàr nan co-phàirtean

Tha gach co-phàirt fo `ui/<ainm_co-phàirt>/`, a' toirt a-steach gach cuidiche leantainn is doca:

- `_.js`: Ionad prìomh a' cho-phàirt, a' toirt a-mach gnìomh ceangail `(dom, ...args) => unmount`
- `_.styl`: Stoidhlichean [Stylus](https://stylus-lang.com/), sgrìobhte fo raon ainm clas bun a' cho-phàirt, gun `@import` eadar co-phàirtean
- `i18n/<cànan>/_.nt`: Teachdaichean iuchair-luach aon-ghluais, a' toirt taic do theacsa-bhuidheann [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
- `i18n/<cànan>/README.md`: Dòc solais a' cho-phàirt, tha an tiotal a' chiad loidhne airson geàrr-chunntas innseachd an làrach taisbeanaidh
- `demo/`: Ionad ro-sheallaidh sgarach, air a dh'fhaighinn gu fèin-ghluasadach nuair a thèid pacad lùgh sgarach a thogail

## Co-phàirtean taobh a-staigh

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): Caid bogsa le clò is solas ioma-laidhne
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): Putan leth-bhailte aon-ghiùlain, le comharradh stàta is ath-shuidheachadh fèin-ghluasadach
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): Taghadh cànan sgaoileadh
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): Bogsa bàr-sgroladh leum eadar-ghnèitheach air a dhèanamh fhèin
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): Panail tabhannan taghaidh a' tionndadh stàit
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): Comharra aotrom air an àrd, a' cur ris dùnachadh fèin-ghluasadach, eadar-ghlacadh sreabha is fàgail le briogadh Esc

## Cuirriachadh eadar-theangaich

Nuair a nì thu `webc tran` no a chur `--tran` ann an òrdugh togail, eadar-theangaichidh e teachdaichean `.nt` is dòcan tro [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

An t-adhar `i18n.nt` ann am freumh an stòir:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Comhar coitcheann airson fo-thaobh eadar-theangaich ri sganadh
- `from`: Còd cànan tùsail
- `to`: Liosta còdan cànanan spèiseil; nuair nach eil sgrìobhte, eadar-theangaichidh e gu gach cànan spèiseil anns an innstruam

Airson mion-sgrìobhaidhean eadar-an-aigh gach fo-phacad is liosta iomlan nam paramaigearan loidhne-òrdugh, faic dòcasan [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli).
