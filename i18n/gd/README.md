# webc

Siostam cho-phàirtean Web gnìomhach gun fhrèam agus slabhraidh innealan togail air leth sìmplidh.

Tha còd tùsail, stoidhlichean, earrannan ioma-chànanach agus slighe ro-sheallaidh gach co-phàirt air an stòradh ann an pasgan fa leth; aig ìre togail, faodar toraidhean ESM tùsail gun eisimeileachdan npm sam bith a chruthachadh, a luchdadh sìos agus a dheasachadh gu dìreach, no an `import` tro URL air-loidhne.

Stèidhichte air [oxc-parser](https://www.npmjs.com/package/oxc-parser), ath-sgrìobhtar gairmean `$i18n` aig àm co-chruinneachaidh: rè leasachaidh, thèid faclan a tharraing a rèir ainmean nan iuchraichean; rè foillseachaidh, a rèir clàran-àireamh an eagrachaidh; agus nuair a thèid cànan atharrachadh, ùraichear teacsa an eadar-aghaidh san àite gun an duilleag a luchdadh a-rithist.

Rè leasachaidh, thèid earrannan a luchdadh a rèir feum gach co-phàirt le taic ri ùrachadh teotha; thèid pasganan foillseachaidh neo-eisimeileach agus taisbeanaidhean co-phàirtean a luchdadh gu slaodach a rèir feum, dìreach am pasgan cànanach a tha a dhìth; thèid prìomh theacsa an làraich iomlan a chur ri chèile a rèir cànan ann am faidhle hash susbaint, a ghabhas a luchdadh suas gu stòradh oibseact no a sgrìobhadh gu pasgan ionadail.

## Stiùireadh leasachaidh

- [Pròiseas leasachaidh co-phàirtean](./dev.md): ailtireachd ath-chleachdaidh ceithir-fhillte, cruthachadh scaffolding, sgrìobhadh loidsig agus pròiseas dearbhaidh
- [Stoidhle agus riaghailtean dealbhaidh gun chreasan](./styl.md): siostaman bunaiteach `Lg`/`Bg`/`Btn`, casg còmhstri ainmean clas agus riaghailtean glaodha lionn
- [Stiùireadh airson taisbeanaidhean a sgrìobhadh agus debugadh](./demo.md): ro-shealladh gun t-siostam cùil, ioma-chànanachd a rèir feum, ùrachadh teotha agus liosta dearbhaidh brabhsair
- [Riaghailtean ioma-chànanachd agus sgrìobhainneachd aig ìre co-dhèanamh](./i18n.md): cruth earrannan, macrò `$i18n`, ùrachadh freagairteach bho thùsan dàta dinimigeach agus eadar-theangachadh

## Stàladh

Stàlaich inneal-lìn-earrannan cruinneil (feumar [Bun](https://bun.sh/) a stàladh an toiseach):

```sh
bun i -g @webc.site/cli
```

Nuair a tha thu ag obair air còd tùsail a' repo seo, às dèidh nan eisimeileachdan a stàladh, faodar na sgriobtaichean a chleachdadh gus a ruith gu luath:

```sh
bun i
bun dev
bun test
```

## Cleachdadh

Cruthaich co-phàirt, tòisich ro-shealladh làrach taisbeanaidh, agus tog pasgan co-phàirt neo-eisimeileach ann an dà cheum gus a luchdadh sìos gu pròiseact a chleachdas e:

```sh
# Cruthaich scaffolding airson co-phàirt ùr
webc new Alert

# Tòisich ro-shealladh làrach taisbeanaidh air a h-uile co-phàirt (faighinn gu http://127.0.0.1:3000 sa bhrabhsair)
webc dev

# Tòisich debugadh iomallach airson aon cho-phàirt (faighinn gu http://127.0.0.1:3000 sa bhrabhsair)
webc dev Copy

# Tog agus ro-sheallaich gu h-ionadail làrach staitigeach taisbeanaidh neo-eisimeileach (HTML + Islands + pasganan cànanach taisbeanaidh a thèid a luchdadh gu slaodach)
webc site --preview

# Ceum 1: Tog co-phàirt in-ghabhailte, gun eisimeileachdan npm, a ghabhas luchdadh sìos gu dist/dl
webc dl

# Ceum 2: Tog pasgan dà-fhillte airson iomraidhean URL air-loidhne agus foillseachadh npm bho dist/dl gu dist/pub
webc pub

# Luchdaich co-phàirtean is cèibhinn bhon CDN no bho liosta-faidhne ionadail gu ext/webc gun npm (gun atharrachadh air package.json)
webc add Copy Toast
```

Faodaidh cuideachd an toradh togail dàrna ceum a chur a-steach tro URL air-loidhne sa bhrabhsair no sa chòd aghaidh (cha tèil coigrichan stail phur a chur a-steach ach mar bhuaidh-taobh a-mhàin):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Structar nam pasganan

- [@webc.site/3d](../../pkg/3d/): brùthadair shader WGSL, luchdaiche Rspack agus uidheamaid benchama dhearbhadh WebGPU, faic [docamaid uidheaman 3D](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): inneal-lìn-earrannan a tha a' cothlamadh scaffolding, debugadh, eadar-theangachadh, togail dà-cheum, luchdadh sìos gun npm agus pròiseas pacaidh làraich staitigeach
- [@webc.site/compile](../../pkg/compile/): co-dhèanair cruth-abhac abstrach `$i18n`, sgrùdaiche eisimeileachdan import agus dearbhair co-dhèanamh phasganan cànanach `.nt`
- [@webc.site/pugc](../../pkg/pugc/): Co-dhèanadair teampallan Pug, a’ cruthachadh gnìomhan lànraichte HTML air an frithealaiche agus modailean DOM mean-fhàsach airson a’ bhrobhsair
- [@webc.site/rsbuild](../../pkg/rsbuild/): plugan [Rsbuild](https://rsbuild.dev/) a tha a' cothlamadh dearbhadh Stylus, gineadair stiùiridh choitcheann agus tionndadh co-dhèanamh `$i18n`
- [@webc.site/site](../../pkg/site/): Inneal pacaideadh airson làraichean statach agus taisbeanaidhean stèidhichte air Pug agus Markdown, faic [eadar-aghaidh togail làraich](../../pkg/site/i18n/zh/README.md) airson mion-fhiosrachadh

## Pasganan co-phàirtean

- `ui/<ainm modail>/`: tha a h-uile modail aonadach a ghabhas iomradh agus luchdadh sìos gu neo-eisimeileach air an cur gu cothromach fo [ui/](../../ui/):
  - Innealan JS fìor-ghlan (le ainmeachadh camelCase, mar [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) agus mar sin air adhart): mar bhun-riaghailt, chan eil annta ach `_.js` agus `i18n/<cànan>/README.md` (faodaidh modailean a dh'fheumas deuchainn eadar-ghnìomhach, leithid `dom`, `demo/` a thoirt leotha cuideachd), chan eil `_.styl` ann
  - Coigrichan stail bunaiteach (clás `style`, ainmean PascalCase-mòr): chan eil ach `_.styl` is prìomh-tharais bhuaidh-taobh `_.js` gun fhoillsich JS ann (a' cur a-steach a stail fhèin is na stail bunaiteach a tha an urra rithe), air a chur a-steach gu dìreach le `import 'https://.../Load.js'`
  - Coigrichan eadar-ghnàth is seòrsachd (clás `ui`, ainmean PascalCase-mòr): a' gabhail `_.js`, `_.styl`, `i18n/<cànan>/README.md` is `demo/`, a' foillseachadh eadar-aghaidh ceangail gnìomhan phur
  - `i18n/<cànan>/_.nt`: earrannan luach-klàr aon-sreathach, a' taic ri in-teachd teampaid [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: slighe ro-sheallaidh neo-eisimeileach agus earrannan `demo/i18n/<cànan>/_.nt` sònraichte do thaisbeanaidhean; nuair a thèid pasganan co-phàirtean `dl`/`pub` agus pasganan cànanach a' phrìomh làraich a thogail, thèid an sgaradh gu fèin-obrachail agus cha tèid an pacadh a-steach don duilleag-dhachaigh
- `site/`: sreath chruinneachaidh làrach taisbeanaidh nam co-phàirtean, faic [site/](../../site/); tha i a' cleachdadh [site.nt](../../site/site.nt) agus teampaid Pug gus frèam iomlan a' làraich agus na h-eileanan eadar-ghnìomhach a thogail

## Co-phàirtean togte a-steach

### Stoidhlichean bunaiteach

- [Badge](../../ui/Badge/): leubail bhàd glaodha lionn
- [Bg](../../ui/Bg/): cùl-raon canabhas rèidh, silc agus soilleir
- [Btn](../../ui/Btn/): siostam iomlan de phutanan glaodha lionn
- [DocGrid](../../ui/DocGrid/): stoidhlichean crìoch-dhealbhaidh grìde sgrìobhainn dà-cholbhach is trì-cholbhach
- [Hero](../../ui/Hero/): stail rèite fhèin-mhìneach airson a' chiad sgrion den duilleag-dhachaigh
- [Lg](../../ui/Lg/): stuthan bunaiteach glaodha lionn agus tokenan dealbhaidh
- [Load](../../ui/Load/): beòthadh luchdachaidh cearclach CSS phur is cosg-àite

### Co-phàirtean eadar-ghnìomhach

- [Bar](../../ui/Bar/) bàr adhartais luchdachaidh aig a' mhullach a nochdas le dàil
- [Back](../../ui/Back/): putan tilleadh cruinn le buileachadh frosted glass
- [Box](../../ui/Box/): bogsa modal pop-up (a' taic ri còmhdach, putan dùnaidh agus dùnadh le Esc)
- [BoxMd](../../ui/BoxMd/) taisbean sgrìobhainnean Markdown ioma-chànanach ann am pasgan pop-up
- [Auth](../../ui/Auth/) riaghlaidh seiseanan ioma-chunntais, a' ceangal post-d, fòn-làimhe, logadh a-steach treas-phàrtaidh, clàradh agus ath-shuidheachadh facal-faire a rèir feum
- [Captcha](../../ui/Captcha/) Ceangail CAPTCHA tagha-clioc tro chàball air ais, le taic ri còmhdach a-staigh, uinneag pop-up agus taisbeanadh far-loidhne
- [Captcha.api](../../ui/Captcha.api/) Ceangail CAPTCHA tro HTTP bìnearaidh, còmhla ri eisimpleir seirbheise Bun
- [Card](../../ui/Card/): cairtean frosted glass gun chreasan agus liostaichean
- [CmdTab](../../ui/CmdTab/): coimeasgair airson tabaichean loidhne-àithne is tùl stàlaidh a thaghadh
- [Copy](../../ui/Copy/): co-phàirt putan-sìona copachaidh le aon bhriogadh (le beachd-bhob agus ath-shuidheachadh fèin-obrachail)
- [Http404](../../ui/Http404/) solàraich duilleag 404 eadar-ghnìomhach agus ceanglaichean tilleadh
- [I18n](../../ui/I18n/): putan eadar-ghluasad ioma-chànanach agus tiodhlac-roghnaidh le sgroladh fìor-riaghailteach
- [Input](../../ui/Input/): bogsa-inntrigidh glainne-liùlach le leubail snàmh (a' toirt taic do RTL is staid mhearachd)
- [InputCode](../../ui/InputCode/) cuir fiosranadh dearbhaidh agus riaghlaidh an cunntadh-fàgail airson ath-sgaoileadh a rèir cunntais
- [InputPassword](../../ui/InputPassword/) bogsa-inntrigidh facal-faire a ghabhas atharrachadh eadar nochdadh agus falach
- [Menu](../../ui/Menu/): menu seòlaidh taobhach le glainne-mhùchail
- [Nav](../../ui/Nav/): bàr-seòlaidh soilleir a' snàmh air a chumail aig mullach na sgrìn
- [NavMenu](../../ui/NavMenu/): bàr-seòlaidh àrd ath-fhreagarrach agus menu drathair airson innealan gluaisgidh
- [LinkMenu](../../ui/LinkMenu/) Menù ceanglaichean taobh a-muigh air a' bhàr àrd, a' toirt taic do dhealbhan-suaicheantas àrd-ùrlair agus aon cheangal a thèid gu dìreach gu susbaint
- [Pop](../../ui/Pop/): co-phàirt aotrom airson beachdan-bhuibhle snàmh le stoidhle glainne
- [Scroll](../../ui/Scroll/): coimeasgair aotrom airson bàraichean-sgrolaidh fìor-riaghailteach a chur os cionn a chèile
- [Search](../../ui/Search/): co-phàirt rannsachaidh airson pannal-àithne coitcheann (a' toirt taic do atharrachadh cànanach gun ùrachadh)
- [DropMenu](../../ui/DropMenu/) fosgail gnìomhan le putan triantanach, le taic airson seòladh le meur-chlàr agus coimeasg rollaidh
- [DropChoice](../../ui/DropChoice/) roghainn-sìos aon-roghainn le saighdean air an taobh chlì a' comharrachadh an roghainn làithrich
- [DropGrid](../../ui/DropGrid/) fosgail menù ìomhaighean air an rèiteachadh gu fèin-obrachail le putan triantanach
- [DropBar](../../ui/DropBar/) cuir putanan ìomhaighean nach eil a' freagairt a-steach do mhenù a rèir leud na loidhne
- [Select](../../ui/Select/): taghadair tuiteamach le glainne-liùlach (a' toirt taic do roghainnean a bhith air an ùrachadh gu dinimigeach)
- [Side](../../ui/Side/): pannal drathair le glainne-mhùchail a' sleamhnachadh a-mach air an taobh chlì no deas
- [Tab](../../ui/Tab/): co-phàirt eadar-ghluasad tabaichean (a' toirt taic do chornan fo-sgìthe rèidh, ùrachadh tabaichean is cumail-stad)
- [TagFilter](../../ui/TagFilter/) sgaoil cairtean loidhne-tìm a rèir tagaichean
- [Timeline](../../ui/Timeline/): taobh-bhàr loidhne-ama bloga roinnte a rèir bliadhna, le drathair airson innealan gluaisgidh
- [Toast](../../ui/Toast/): bàraichean beachd aotrom air an còrdadh ri chèile (a' toirt taic do staid àbhaisteach is mhearachd)
- [Toc](../../ui/Toc/): pannal-susbaint snàmh a tha a' leantainn sgroladh an teacsa is a' soilleireachadh

### Cruthachadh susbaint

- [Code](../../ui/Code/): coimeasgair airson còd aotrom a thaisbeanadh le copachadh le aon bhriogadh
- [H1](../../ui/H1/): ceann-tiotal meatailt le gràdadh meadhanach
- [Md](../../ui/Md/): co-phàirt aotrom is sàbhailte airson Markdown a dhealbhachd (le putan copachaidh air bloighean-còd hydrataichte)
- [O](../../ui/O/): fo-cheann-tiotal roinne le cearcall gorm

### Uidseaman 3D

- [Logo3d](../../ui/Logo3d/): logo 3D air duilleag-dhachaigh na làraich oifigeile, a' cur taic ri sgeathadh a-steach, buntainn air tarraing os cionn agus re-ruidh le briogadh
- [Stage3d](../../ui/Stage3d/): coimeasg a' cur aghaidh eadar cànbas 3D is ìomhaigh cùl-fhille stèidhichte
- [Text3d](../../ui/Text3d/): lughdhaich teacsa 3D il-iomraidh
- [TextReveal](../../ui/TextReveal/): beò-ghluasad nochdadh litir air litir is facal air facal
- [Word3d](../../ui/Word3d/): marca-facail 3D ann an co-shìnte ris an icon

### Ullachaidhean JS glan

- [$i18n](../../ui/$i18n/) luchdaich pacaidean cànan, atharraich cànan agus fo-sgrìobh ri atharrachaidhean air earrannan teacha, faic [àm-rianachd ioma-chànanach](../../ui/$i18n/i18n/zh/README.md) airson mion-fhiosrachadh.

- [dom](../../ui/dom/) ath-chleachd nódan, tachartasan agus gnìomhan sgrios
- [ease](../../ui/ease/): adhartas, tarsrainn agus fincseanan sìoil do bheò-ghluasad
- [key](../../ui/key/): dearbhadh staid eadar-theachd meur-chlàir is trigradh ruigsinneachd
- [lazyMount](../../ui/lazyMount/): mountadh faoileach le coimheadachd airson taisbeanaidhean no modailean àrd-chosgais
- [link](../../ui/link/): casg air ceanglaichean den aon thùs is comharrachadh `_blank` air ceanglaichean taobh a-muigh
- [markdown](../../ui/markdown/): dì-chòdaiche Markdown stèidhichte air inneal-staid gun riaghailtean pàtranaichte, le criathradh sàbhailteachd
- [math](../../ui/math/): coimpiutaire TeX gu MathML gun riaghailtean pàtranaichte, a' luchdadh a rèir feum
- [net](../../ui/net/): rèitich ro-ràdh API làraich, gnìomhan ceadachaidh agus tilleadh mearachd HTTP
- [outTap](../../ui/outTap/): èisteachd ri briogaidhean taobh a-muigh eileamaid
- [router](../../ui/router/) làimhsich ruitheadaireachd an neach-dèiligidh, luchdachadh duilleagan agus eadar-ghluasad seallaidhean
- [rx](../../ui/rx/): coimeasgair luach ath-fhreagarrach glè shìmplidh le fo-sgrìobhaidhean dhiùltach
- [scrollHide](../../ui/scrollHide/): falach nuair a sgrolar sìos, taisbeanadh nuair a sgrolar suas
- [scrollSpy](../../ui/scrollSpy/): èisteachd ri sgroladh gus suidheachadh cheann-tiotalan sgrìobhainn a lorg
- [store](../../ui/store/): leughadh is sgrìobhadh luachan-uchd a tha air an cumail gu maireannach san àite ionadail
- [textFit](../../ui/textFit/): tomhas air cànbas fo-sgrion is plana dinamach airson meud fònt fèin-mhìneach
- [textSegment](../../ui/textSegment/): roinneadh teacsa a-rèir facail is gràfeaman
- [wgpu](../../ui/wgpu/): bun-eileamaidean àm-ruidh WebGPU sùbail is fràgan shader co-roinnte

## Deuchainn is dearbhadh

Rachaibh gu bun-fhòlder an stòrais agus ruith `bun test` gus an seata deuchainn iomlan a chur an gnìomh, a' còmhdach:

- ath-sgrìobhadh `$i18n` aig àm co-dhèanamh, sgrùdadh eisimeileachdan, sgaradh crìochan eintiteasan `demo/` is dearbhadh `.nt`
- ruith co-phàirtean gun chinn, dì-chòdaiche Markdown/MathML gun riaghailtean pàtranaichte, is eadar-ghluasad ioma-chànanach ann an àm fìor
- togail sgaoilidh dà-cheum (`dl` -> `pub` -> `add`), slighe CLI, is togail làrach taisbeanaidh stèidhichte neo-eisimeileach

## Suidheachadh eadar-theangachaidh

Nuair a ruithear `webc tran` no nuair a chuirear `--tran` san àithne togail, gheibhear eintiteasan `.nt` is sgrìobhainnean eadar-theangairte tro [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Eisimpleir [i18n.nt](../../i18n.nt) ann am bun-fhòlder an stòrais:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: ainm-samhail airson an fhòlder a thèid a sgrùdadh airson eadar-theangachaidh
- `from`: còd a' chàin tùsail
- `to`: liosta de chòdan chànanan targaid; ma thèid a fhàgail a-mach, gheibhear eadar-theangachadh gu gach cànan targaid togte a-steach don uirlear

Airson mìneachaidhean eadar-aghaidhean gach fo-phacaid is liosta iomlan nam paramadairean loidhne-àithne, faic [Dòchas CLI](../../pkg/cli/i18n/zh/README.md).
