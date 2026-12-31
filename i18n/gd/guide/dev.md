# Pròiseas Leasachaidh Co-phàirtean

Structar ceithir-sreathach de cho-phàirtean ri fhaighinn a-rìs le cearcall leasachaidh dùinte.

## 1. Sreathan is Ais-mhairsinn Còd Coitcheann

- Ìre nam prìomhachdan plataid [pkg/](../../../pkg/): far a bheil prìomhachdan a' cho-theòir, an àite-obrachaidh, agus euslaintean togail; chan eil tiama seallaidh no loidsig gnothachais ann.
- Ìre euslaint JS fùite (`ui/<name>/`, ainmichte ann an cumadh uachdar-camag beag, m. [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): far a bheil giùlan JS fùite is loidsig euslaint a tha ri-ghlacadh eadar phàirtean; chan eil `_.styl` no `demo/` ann, 's urrainn dhaibh a bhith nam module ciad-ìre ann an `webc add` agus ann an aonadh faile aon CDN, agus air an làraich seallaidh air an clasachadh a rèir adhartais mar «Sgriobt fùite» no «Iarrtaran is roithead» msaa.
- Sreath phàirtean stoidhle bhunaiteach (clasa `style`, ainmeachadh CamelCase): mar eisimpleir [Lg](../../../ui/Lg/) (tèidhean dealbhaidh is stuth gloine), [Bg](../../../ui/Bg/) (cùl-raon canvas gan crith), [Btn](../../../ui/Btn/) (siostam putanan aonaichte), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); chan eil `_.js` a' cur a-mach JS sam, tha e dìreach a' toirt a-steach `_.styl` fhèin is na pàirtean stoidhle bhunaiteach mar bhuaidhean-taobh
- Sreath cho-phàirtean eadar-obrachaidh is susb (clasan `ui`, ainm cam-mòr): a' cleachdadh a-rìs co-phàirtean stalan bunaiteach agus modulan innealan JS glan, a' cur a-mach eadar-aghaidh ceangail ghnìomh glan agus a' tilleadh làmh dhì-chuir no cruinneach smachd (ann an tuba iomadh làmh, cuir `unmount` mu dheireadh; airson 4 nì no barrachd, till oibseact ainmichte)
- Sreath cruinneachaidh an làraich taisbeanaidh [site/](../../../site/): cum roinneachadh duilleig [site.nt](../../../site/site.nt), crann-loc Pug agus sgrìobh inntrigidh; leagail eadar-obrachadh choitcheann, prìomh-bhunaidean is stalan uile sìos gu `ui/` no `pkg/`
- Cruth-laidh aithriseach a tha air a roinn [ui/_demo/](../../../ui/_demo/): thathar a' cleachdadh dealbh leis an ro-àireamh `_` airson gnìomhan gineadh dàta eisimpleir agus stoidhlich cruth-laidhe coitcheann a bhith ri-ghlacadh le `demo/` nan pàirtean (m. `.DemoRow`, `.DemoCol`, `.DemoMsg`), agus bidh pròiseas a' co-theòiridh agus a' sgaoilinn a' dol seachad gu fèin-ghluais air dealbhan le ro-àireamh fo-loidhne.

## 2. Crann-loc is Pleanadh Sreath-fhaidhlichean

- Mus cruthaich thu roinn ùr, coimhead air co-phàirtean ann mu thràth ann an [ui/](../../../ui/) agus [Clàr Co-phàirtean](../README.md#内置组件); gabh comas bunaiteach ri fhaighinn a-rìs no leudachadh a' chiad àite.
- Ùrachadh fèin-ghluasadach an fhreimh-obrach [buidheann nam co-phàirtean](../../../site/compGroup.js). Thèid innealan camelCase a chur fo `cat_js`, agus co-phàirtean PascalCase fo `cat_ui`; faodar `--cat` a chleachdadh cuideachd gus buidheann a th’ ann mar-thà ainmeachadh. Ruitheadh `bun new motionCurve` aig freumh an stòrais gus co-phàirt sgriopta shìmplidh camelCase a chruthachadh. Cha ghine an fhreim-obrach ach `_.js` agus `i18n/zh/README.md`. Cuir gnìomhan eisimpleir an àite, agus dearbhaich iad fa leth le iomradh neo-eisimeileach agus le an neach-cleachdaidh fhèin. Faodaidh tu [ease](../../../ui/ease/) agus [textSegment](../../../ui/textSegment/) a chleachdadh mar iomradh.
- Chleachd co-phàirtean le stìleachd is sealladh cruth mòr-camail airson ainmeachadh; ruit an àithne gu h-ìosal gus an tasglann choileanta a chruthachadh。

```sh
bun new Alert
```

- Cumhach structar sreath-fhaidhlichean:
  - `ui/<Comp>/_.js`: prìomh inntrigh a' cho-phàirt
  - `ui/<Comp>/_.styl`: stalan a' cho-phàirt
  - `ui/<Comp>/demo/`: inntrigh ro-sheallaidh neo-eisimeach agus facalan taisbeanaidh `demo/i18n/zh/_.nt` (`dl`/`pub` agus `add` a' seachnadh fèin-ghluais)
  - `ui/<Comp>/i18n/zh/_.nt`: facalan Sìneach a' cho-phàirt (na teacsa a chleachdas a' co-phàirt fhèin a-mhàin)
  - `ui/<Comp>/i18n/zh/README.md`: doichead mìneachaidh Sìneach a' cho-phàirt
  - `ui/<Comp>/svg/`: ìomhaighean SVG a chleachdas a' co-phàirt fhèin (cruthaich rè iarraidh)

## 3. Sgrìobh Loidsig a' Cho-phàirt (`ui/<Comp>/_.js`)

- Leugh [Lagha Còd JS](../../../skill/js.md) mus leasaich thu (gnìomhan glan gun `class`, gnìomhan sailean, aonaich dearbhangaraidhean `const`, caomh-varabal liosta a cheannach le `_li`, mìneachaidhean Beurla).
- Thèid prìomh-ghnàthachan airson nòdan, iarrtasan is glanadh a thoirt a-steach gu cruinn bho [dom](../../../ui/dom/) (`../dom/_.js`):
  - Cùir is comharran: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Gnìomhan is sgrùdaidhean: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Tachartasan is dì-cheangal: `$on`, `$esc`, `$root`, `$un` (a' cruinneachadh grunn ghnìomhan dì-cheangail is a' dèanamh cinnteach gun tèid glanadh co-ionann a dhèanamh), `$unPush` (a' cruinneachadh làimhsealaichean dì-cheangail roghnach de sheòrsa gnìomh a-mhàin)
- Toir batarach gu dìreach `document.createElement`; nuair a ghlanas no ath-arrangas tu nodan a-mhala le liosta, cleachd `$rm` no `$clear`, na lean air `.textContent = ''`, cinnt giùlan co-ionann ann an brabhsair agus àrainn deuchainn gun cheann.
- Tha toirmeas air cofhàirtean tagradhean gnìomhachais a dhèanamh gu dìreach. Thèid eadar-aghaidhean riatanach a phasaidh a-rèir suidhe gu `init(load, submit)`, agus thèid callback an aon ghnìomh roghainneil a phasaidh a-rèir suidhe aon uair gu `setXxx(a, b, c)`, air an clàraich agus air an dhi-chlàraich mar sgop gu lèir. Bidh demoichean a' toirt seachad dàta ionadail, agus bidh làraich oifigeil a' cur a-steach callback tagraidhean fhèin. Faic [Treasaiche Leasachaidh Cofhàirtean](../../../skill/webc.md) airson eiseimplidhean slàn.
- Feumaidh pàirtean a ghlacaidh liostaichean no lèibheilachan bhon taobh a-muigh taic a thoirt do luchdaiche `(lang) => ...` no làmh-luaidh ùrachaidh an sin mar `init(title, item_li)` a sholarachadh, agus thèid staid neo-eisimeileach a h-ùrachadh tro `setActive`, gus dèanamh cinnteach gu bheil atharrachadh cunntach gun ath-luadh nuair a thèid cànan a thionndadh agus staid eadar-obrachaidh an neach-cleachdaidh air a ghleidheadh (faic [Sreath ioma-chànanach is ùidseachd](./i18n.md) airson mion-fhiosrachadh).
- Cuir a-steach crìoch-eisimeach eadar cho-phàirtean le slat choimeas gu dìreach (mar `import '../Btn/_.js'` no `import scrollHide from '../scrollHide/_.js'`); fuasglaidh [dl.js](../../../pkg/cli/src/cmd/dl.js) agus `webc add` eisimeach traspasaidh gu fèin-ghluais.

## 4. Sgrìobh Stalan is Ìomhaighean (`ui/<Comp>/_.styl`)

- Lean [Lagha Stalan is Dealbhaidh Gun Chrìochan](./styl.md), gabh tocan caomh-varabal `Lg` agus ainmean clas `Btn`/`Badge` a-rìs a' chiad àite, toir batarach `@import` eadar cho-phàirtean.

## 5. Sgrìobh Taisbeanadh Neo-eisimeach is Doichead

- Faic [Lagha Taisbeanaidh is Deasg](./demo.md) airson lagh an taisbeanaidh, agus [Lagha Ioma-chànan is Doichead](./i18n.md) airson facalan is README.

## 6. Deuchainn is Dearbhadh Seallaidh

1. Cur deuchainnean aonaid airson na co-phàirtean ùra a-steach gu [ui.component.test.js](../../../test/ui.component.test.js); nuair a tha cur ris no toirt air falbh ann am pasgan `ui/` no atharrachaidhean ann an urra eadar cho-phàirtean an sàs, ùraich [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) agus [cli.test.js](../../../test/cli.test.js) ann an co-rè.
2. Runn `bun test` gus giùlan nam pàirtean, an togail dhà-cheumach (`dl` -> `pub`), stàladh chleachdaireachdan `add` agus togail an làraich seallaidh a dhearbhadh.
3. Cuir `bun dev <Comp>` agus `bun dev` an gnìomh, fosgail `http://127.0.0.1:3000` sa bhrabhsair gus an dèidean (`1280x800`) is an t-inneal glùthaidh (`390x844`) a sgrùdadh.

## 7. Ath-sgrùdadh is eadar-theangachadh ioma-chànanach

- A rèir [Riaghailtean còd JS](../../../skill/js.md) is [Riaghailtean stèil is dealbhaidh co-ghiùilte](./styl.md), sgrùd còd dùblasta is buaireadh nan ainm-clas.
- Às dèidh dreach dheireannach nan fo-sgrìobhaidhean is nan teirmean ann an Sìnis a dhearbhadh, runn `bun run tran` gus dreachan nan cànanan eile a ghineadh aig an aon àm.
