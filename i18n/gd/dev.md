# Pròiseas Leasachaidh Co-phàirtean

Structar ceithir-sreathach de cho-phàirtean ri fhaighinn a-rìs le cearcall leasachaidh dùinte.

## 1. Sreathan is Ais-mhairsinn Còd Coitcheann

- Sreath prìomh-bhunasach a' phlatafoim [pkg/](../../pkg/): prìomh-bhunaidean DOM, freagairteachd, àraidhearan agus innealan togail; gun themaichean seallaidh no loidsig ghoileara
- Sreath innealan JS glan (`ui/<name>/`, ainm cam-geugh, mar [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): eagar is loidsig innealan JS glan a chleachdar a-rìs eadar cho-phàirtean; gun `_.styl` no `demo/`, faodaidh i a bhith na mheòrachd a' chiad ghear ann an `webc add`, import aon-fhaidhile CDN agus taisbeanadh roinneil "Innealan JS Glan" air an làrach taisbeanaidh
- Sreath phàirtean stoidhle bhunaiteach (clasa `style`, ainmeachadh CamelCase): mar eisimpleir [Lg](../../ui/Lg/) (tèidhean dealbhaidh is stuth gloine), [Bg](../../ui/Bg/) (cùl-raon canvas gan crith), [Btn](../../ui/Btn/) (siostam putanan aonaichte), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); chan eil `_.js` a' cur a-mach JS sam, tha e dìreach a' toirt a-steach `_.styl` fhèin is na pàirtean stoidhle bhunaiteach mar bhuaidhean-taobh
- Sreath cho-phàirtean eadar-obrachaidh is susb (clasan `ui`, ainm cam-mòr): a' cleachdadh a-rìs co-phàirtean stalan bunaiteach agus modulan innealan JS glan, a' cur a-mach eadar-aghaidh ceangail ghnìomh glan agus a' tilleadh làmh dhì-chuir no cruinneach smachd (ann an tuba iomadh làmh, cuir `unmount` mu dheireadh; airson 4 nì no barrachd, till oibseact ainmichte)
- Sreath cruinneachaidh an làraich taisbeanaidh [site/](../../site/): cum roinneachadh duilleig [site.nt](../../site/site.nt), crann-loc Pug agus sgrìobh inntrigidh; leagail eadar-obrachadh choitcheann, prìomh-bhunaidean is stalan uile sìos gu `ui/` no `pkg/`
- Stalan taisbeanaidh choitcheann [ui/_demo/](../../ui/_demo/): roinn le ro-rùin `_` airson stalan cruth choitcheann ann an `demo/` nan co-phàirtean a chleachdadh a-rìs (mar `.DemoRow`, `.DemoCol`, `.DemoMsg`); dh'fhaighnichear roinnean le ro-rùin loine gu fèin-ghluais sa phròiseas àraidh is sgaoilidh

## 2. Crann-loc is Pleanadh Sreath-fhaidhlichean

- Mus cruthaich thu roinn ùr, coimhead air co-phàirtean ann mu thràth ann an [ui/](../../ui/) agus [Clàr Co-phàirtean](./README.md#内置组件); gabh comas bunaiteach ri fhaighinn a-rìs no leudachadh a' chiad àite.
- Ruith an òrduigh gus structar sreath-fhaidhlichean a chruthachadh; cleachd ainm cam-mòr (PascalCase) airson ainm a' cho-phàirt:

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

- Leugh [Lagha Còd JS](../../skill/js.md) mus leasaich thu (gnìomhan glan gun `class`, gnìomhan sailean, aonaich dearbhangaraidhean `const`, caomh-varabal liosta a cheannach le `_li`, mìneachaidhean Beurla).
- Thèid prìomh-ghnàthachan airson nòdan, iarrtasan is glanadh a thoirt a-steach gu cruinn bho [dom](../../ui/dom/) (`../dom/_.js`):
  - Cùir is comharran: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Obair is rannsachadh: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Tachartanan is dhì-chur: `$on`, `$esc`, `$root`, `$un` (cruinnich iomadh gnìomh dhì-chuir agus cinnt glanadh cumhach)
- Toir batarach gu dìreach `document.createElement`; nuair a ghlanas no ath-arrangas tu nodan a-mhala le liosta, cleachd `$rm` no `$clear`, na lean air `.textContent = ''`, cinnt giùlan co-ionann ann an brabhsair agus àrainn deuchainn gun cheann.
- Eadar-aghaidh dàta air a sgarradh bho chùlaing; seachd toradh dàta agus gluais cùl-inntrig staid tro argamaidean; feumaidh co-phàirtean a ghabhas liostaichean no comharran seach a' muigh lùdag `(lang) => ...` no làimhnean ùrachaidh inntimseach mar `setList`/`setLabels`/`setTitle` a thilleadh, gus atharrachadh sync gun ath-lorg a dhèanamh nuair a thèid cànan a choileachd agus staid eadar-obrachaidh an neach-cleachdaidh a chumail (faic [Lagha Ioma-chànan is Doichead](./i18n.md)).
- Cuir a-steach crìoch-eisimeach eadar cho-phàirtean le slat choimeas gu dìreach (mar `import '../Btn/_.js'` no `import scrollHide from '../scrollHide/_.js'`); fuasglaidh [dl.js](../../pkg/cli/src/cmd/dl.js) agus `webc add` eisimeach traspasaidh gu fèin-ghluais.

## 4. Sgrìobh Stalan is Ìomhaighean (`ui/<Comp>/_.styl`)

- Lean [Lagha Stalan is Dealbhaidh Gun Chrìochan](./styl.md), gabh tocan caomh-varabal `Lg` agus ainmean clas `Btn`/`Badge` a-rìs a' chiad àite, toir batarach `@import` eadar cho-phàirtean.

## 5. Sgrìobh Taisbeanadh Neo-eisimeach is Doichead

- Faic [Lagha Taisbeanaidh is Deasg](./demo.md) airson lagh an taisbeanaidh, agus [Lagha Ioma-chànan is Doichead](./i18n.md) airson facalan is README.

## 6. Deuchainn is Dearbhadh Seallaidh

1. Cuir deuchainnean aon-ghnìomh airson co-phàirtean ùra ann an [ui.components.test.js](../../test/ui.components.test.js); nuair a bheir cur ris no toirt air falbh bho roinn `ui/` no atharrachadh eisimeach eadar cho-phàirtean, ùraich [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) agus [cli.test.js](../../test/cli.test.js) gu sync.
2. Runn `bun test` gus giùlan nam pàirtean, an togail dhà-cheumach (`dl` -> `pub`), stàladh chleachdaireachdan `add` agus togail an làraich seallaidh a dhearbhadh.
3. Cuir `bun dev <Comp>` agus `bun dev` an gnìomh, fosgail `http://127.0.0.1:3000` sa bhrabhsair gus an dèidean (`1280x800`) is an t-inneal glùthaidh (`390x844`) a sgrùdadh.

## 7. Ath-sgrùdadh is eadar-theangachadh ioma-chànanach

- A rèir [Riaghailtean còd JS](../../skill/js.md) is [Riaghailtean stèil is dealbhaidh co-ghiùilte](./styl.md), sgrùd còd dùblasta is buaireadh nan ainm-clas.
- Às dèidh dreach dheireannach nan fo-sgrìobhaidhean is nan teirmean ann an Sìnis a dhearbhadh, runn `bun run tran` gus dreachan nan cànanan eile a ghineadh aig an aon àm.
