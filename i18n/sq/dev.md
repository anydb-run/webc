# Procesi i zhvillimit të komponentëve

Arkitektura me katër shtresa komponentësh të ripërdorshëm dhe rrethi i mbyllur i zhvillimit.

## 1. Ndarja në shtresa dhe ripërdorimi i kodit të përbashkët

- Shtresa e primitivave të platformës [pkg/](../../pkg/): ruan kompilatorin, primitivat e kohës së ekzekutimit dhe mjetet e ndërtimit; nuk shkruhen as tematika vizuale, as logjikë biznesi
- Shtresa e mjeteve me JS të pastër（`ui/<name>/`, emërtim lowerCamelCase, si [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)）: ruan sjellje dhe logjikë mjetesh me JS të pastër, të ripërdorshme ndërmjet komponentëve; nuk përmban `_.styl` as `demo/`, mund të përdoret si modul i nivelit të parë me `webc add` ose të importohet si skedar i vetëm përmes CDN-së; në faqen e demonstrimit klasifikohet sipas përdorimit në kategori si «skript i pastër» ose «kërkesa dhe rrugëtim»
- Shtresa e komponentëve bazë të stilit (klasa `style`, emërtim PascalCase): si [Lg](../../ui/Lg/) (tokenë dizajni dhe material xhami), [Bg](../../ui/Bg/) (sfond pa ndërprerje i kanvasit), [Btn](../../ui/Btn/) (sistem i unifikuar butonash), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` nuk ka asnjë eksport JS, importon vetëm si efekt anësor vetë `_.styl`-in dhe komponentët bazë të stilit
- Shtresa e komponentëve me ndërveprim dhe përmbajtje (lloji `ui`, emërtim me kamele të madh): ripërdoron komponentët bazë me stila dhe modulat e mjeteve të pastër JS, exporton interfaced e pastër funksioni për montim dhe kthen gjunjë demontimi ose bashkësi kontrolli (kur tupëli ka shumë gjunjë, `unmount` vendoset i fundi; 4 ose më shumë kthen objekt me emër)
- Shtresa e montimit të faqes së demonstrimit [site/](../../site/): ruan konfigurimin e faqes [site.nt](../../site/site.nt), skelet Pug dhe skedaren hyrëse; ndërveprimet e përgjithshme, primitivat dhe tipografia transferohen krejtësisht në `ui/` ose `pkg/`
- Formatimi i përbashkët i demonstrimeve [ui/_demo/](../../ui/_demo/): direktorët me parashtesë `_` përdoren nga `demo/` e komponentëve për të ripërdorur funksione gjeneruese të të dhënave shembullore dhe stile publike të layout-it (si `.DemoRow`, `.DemoCol`, `.DemoMsg`); gjatë procesit të kompilimit dhe shpërndarjes, direktorët me parashtesë nën-vijë shpërfillen automatikisht

## 2. Korniza (scaffold) dhe planifikimi i direktorive

- Përpara se të krijoni të re, shikoni komponentët ekzistues në [ui/](../../ui/) dhe [Indeksi i komponentëve](./README.md#komponentët-e-brendshëm); aftësitë bazë që mund të ripërdoren ripërdoren ose zgjohen përparësisht.
- Së pari, regjistro emrin në [Grup komponentesh](../../site/compGroup.js). Në rrënjën e depozitës, ekzekuto `bun new motionCurve` për të krijuar një komponent skripti të pastër me emërtim lowerCamelCase. Skeleti gjeneron vetëm `_.js` dhe `i18n/zh/README.md`. Zëvendëso funksionin shembull dhe verifiko veç e veç importimin e pavarur dhe thirrjet aktuale. Mund të referohesh te [ease](../../ui/ease/) dhe [textSegment](../../ui/textSegment/).
- Komponentët me stile dhe demonstrime emërtohen me UpperCamelCase, ekzekuto komandën më poshtë për të gjeneruar strukturën e plotë të direktorive.

```sh
bun new Alert
```

- Konventa e strukturës së direktorive:
  - `ui/<Comp>/_.js`: hyrja kryesore e komponentit
  - `ui/<Comp>/_.styl`: stilet e komponentit
  - `ui/<Comp>/demo/`: hyrje e pavarur parashikimi dhe fjalorë demonstrimi `demo/i18n/zh/_.nt` (`dl`/`pub` dhe `add` i injorojnë automatikisht)
  - `ui/<Comp>/i18n/zh/_.nt`: fjalorë në kinezisht të komponentit (vetëm tekstet e përdorura nga vetë komponenti)
  - `ui/<Comp>/i18n/zh/README.md`: dokumentacion shpjegues në kinezisht i komponentit
  - `ui/<Comp>/svg/`: ikona SVG të përdorura nga komponenti (krihen sipas nevojës)

## 3. Shkrimi i logjikës së komponentit (`ui/<Comp>/_.js`)

- Para zhvillimit, lexoni [Normat e kodit JS](../../skill/js.md) (funksione të pastra pa `class`, funksionë shigjetash, bashkimi i deklarimeve `const`, variabël listash që mbarojnë me `_li`, komente në anglisht).
- Nodet, kërkimet dhe pastrimi importohen të gjitha në mënyrë të unifikuar si primitive nga [dom](../../ui/dom/) (`../dom/_.js`):
  - Kontenierë dhe etiketa: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Veprime dhe kërkime: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Ngjarje dhe çinstalim: `$on`, `$esc`, `$root`, `$un` (bashkon disa funksione çinstalimi dhe garanton pastrim idempotent), `$unPush` (mbledh vetëm doreza opsionale çinstalimi të llojit funksion)
- Nuk lejohet thirrja e drejtpërdrejtë e `document.createElement`; për pastrim ose zëvendësim të nën-nodheve të listave dinamike përdorni `$rm` ose `$clear`, mos besoni `.textContent = ''`, për të garantuar sjellje identike në shfletues dhe mjedhet e testimit headless.
- Komponenti nuk lejohet të dërgojë drejtpërdrejt kërkesa biznesi. Interfacet e domosdoshme i kalojnë me pozicion te `init(load, submit)`; kthimet e thirrjes për të njëjtën funksionalitet opsional i kalojnë një herë me pozicion te `setXxx(a, b, c)`, për regjistrimin dhe çregjistrimin e të gjithë grupit. Demonstrimi ofron të dhëna lokale; në faqen zyrtare, kthimet e thirrjes së kërkesave duhet të injektohen nga vetë sistemi. Shembullin e plotë shihni në [Udhëzuesi i zhvillimit të komponentëve](../../skill/webc.md).
- Komponentët që pranojnë lista ose etiketa nga jashtë duhet të mbështesin një ngarkues `(lang) => ...` ose të ofrojnë trajtues përditësimi në vend si `init(title, item_li)`; gjendja e pavarur përditësohet me `setActive`, duke siguruar që kalimi i gjuhës të sjellë ndryshime të sinkronizuara pa rifreskim dhe të ruajë gjendjen e ndërveprimit të përdoruesit (për hollësi, shihni [Specifikimet për shumë gjuhë dhe dokumentacion](./i18n.md)).
- Varësitë midis komponentëve importohen direkt me rrugë relativë (p.sh. `import '../Btn/_.js'` ose `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) dhe `webc add` i zgjidhin automatikisht varësitë transitore.

## 4. Shkrimi i stileve dhe ikonave (`ui/<Comp>/_.styl`)

- Ndiqni [Normat e stileve dhe dizajnit pa qetë](./styl.md), ripërdorni përparësisht toketë variabël të `Lg` dhe emrat e klasave `Btn`/`Badge`; `@import` midis komponentëve nuk lejohet.

## 5. Shkrimi i demonstrimit të pavarur dhe dokumentacionit

- Normat e demonstrimit shihen në [Udhezuesi i demonstrimit dhe debuggit](./demo.md), normat e fjalorëve dhe README në [Normat e shumëgjuhësisë dhe dokumentacionit](./i18n.md).

## 6. Testimi dhe miratimi vizual

1. Shtoni testet njësisore për komponentët e rinj në [ui.component.test.js](../../test/ui.component.test.js); kur përfshihet shtimi ose fshirja në direktorinë `ui/` ose ndryshimet e varësive midis komponentëve, azhurnoni në mënyrë të sinkronizuar [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) dhe [cli.test.js](../../test/cli.test.js).
2. Ekshebuto `bun test` për të verifikuar sjelljen e komponentëve, ndërtimin në dy hapa (`dl` -> `pub`), instalimin e varësisë `add` dhe ndërtimin e faqes demonstruese.
3. Ekshebuto `bun dev <Comp>` dhe `bun dev`, hap në shfletues `http://127.0.0.1:3000` dhe kontrollo pamjen e desktop-ut (`1280x800`) dhe atë mobile (`390x844`).

## 7. Përshqyrim i përsëritur dhe përkthim në shumë gjuhë

- Krahasoni me [Normat e kodit JS](../../skill/js.md) dhe [Normat e stilit dhe dizajnit të vazhdueshëm](./styl.md), pastaj ripërshqyrni kodin e përsëritur dhe konfliktet e emrave të klasave.
- Pasi të konfirmohen dokumentet dhe terma në kinezis, ekzeshuto `bun run tran` për të gjeneruar sinkronisht versionet në gjuhët e tjera.
