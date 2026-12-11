# Procesi i zhvillimit të komponentëve

Arkitektura me katër shtresa komponentësh të ripërdorshëm dhe rrethi i mbyllur i zhvillimit.

## 1. Ndarja në shtresa dhe ripërdorimi i kodit të përbashkët

- Shtresa e primitivave të platformës [pkg/](../../pkg/): përmban primitivat e DOM, reagjohshmëri, kompilues dhe mjete ndërtimi; nuk shkruhen tema vizuale apo logjikë biznesi
- Shtresa e mjeteve të pastër JS (`ui/<name>/`, emërtim me kamele të vogël, p.sh. [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): përmban sjellje dhe logjikë mjeshë të pastër JS të ripërdorura midis komponentëve; nuk përmban `_.styl` dhe `demo/`, mund të përdoret si modul i klasës së parë në `webc add`, import të vetëm skedari nga CDN dhe klasifikimi "Mjete të pastër JS" në faqen e demonstrimit
- Shtresa e komponentëve bazë të stilit (klasa `style`, emërtim PascalCase): si [Lg](../../ui/Lg/) (tokenë dizajni dhe material xhami), [Bg](../../ui/Bg/) (sfond pa ndërprerje i kanvasit), [Btn](../../ui/Btn/) (sistem i unifikuar butonash), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` nuk ka asnjë eksport JS, importon vetëm si efekt anësor vetë `_.styl`-in dhe komponentët bazë të stilit
- Shtresa e komponentëve me ndërveprim dhe përmbajtje (lloji `ui`, emërtim me kamele të madh): ripërdoron komponentët bazë me stila dhe modulat e mjeteve të pastër JS, exporton interfaced e pastër funksioni për montim dhe kthen gjunjë demontimi ose bashkësi kontrolli (kur tupëli ka shumë gjunjë, `unmount` vendoset i fundi; 4 ose më shumë kthen objekt me emër)
- Shtresa e montimit të faqes së demonstrimit [site/](../../site/): ruan konfigurimin e faqes [site.nt](../../site/site.nt), skelet Pug dhe skedaren hyrëse; ndërveprimet e përgjithshme, primitivat dhe tipografia transferohen krejtësisht në `ui/` ose `pkg/`
- Tipografia e përbashkët e demonstrimit [ui/_demo/](../../ui/_demo/): direktivat me parafiks `_` përdoren vetëm për ripërdorimin e stileve të layout-it publik në `demo/` të komponentëve (p.sh. `.DemoRow`, `.DemoCol`, `.DemoMsg`); proceset e kompilimit dhe shpërndarjes i injorojnë automatikisht direktivat me parafiks nënvijëz

## 2. Korniza (scaffold) dhe planifikimi i direktorive

- Përpara se të krijoni të re, shikoni komponentët ekzistues në [ui/](../../ui/) dhe [Indeksi i komponentëve](./README.md#komponentët-e-brendshëm); aftësitë bazë që mund të ripërdoren ripërdoren ose zgjohen përparësisht.
- Eksekutoni komandën për të gjeneruar skeletin e direktorive; emrat e komponentëve përdorin kamele të madhe (PascalCase):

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
  - Veprime dhe pyetje: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Ngjarje dhe demontim: `$on`, `$esc`, `$root`, `$un` (agregon shumë funksione demontimi dhe garanton pastrim idempotent)
- Nuk lejohet thirrja e drejtpërdrejtë e `document.createElement`; për pastrim ose zëvendësim të nën-nodheve të listave dinamike përdorni `$rm` ose `$clear`, mos besoni `.textContent = ''`, për të garantuar sjellje identike në shfletues dhe mjedhet e testimit headless.
- Interfaced e të dhënave është i shkëputur nga backend-i; marrja e të dhënave dhe thirrjet e kthimit të gjendjes kalojnë si parametra; komponentët që pranojnë lista ose etiketa të jashtme duhet të mbështesin ngarkues `(lang) => ...` ose të ofrojnë gjunjë përditësimi në vend si `setList`/`setLabels`/`setTitle`, për të siguruar ndryshime sinkrone pa rifreskim kur ndryshohet gjuha dhe ruajtjen e gjendjes së ndërveprimit të përdoruesit (shih [Normat e shumëgjuhësisë dhe dokumentacionit](./i18n.md)).
- Varësitë midis komponentëve importohen direkt me rrugë relativë (p.sh. `import '../Btn/_.js'` ose `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) dhe `webc add` i zgjidhin automatikisht varësitë transitore.

## 4. Shkrimi i stileve dhe ikonave (`ui/<Comp>/_.styl`)

- Ndiqni [Normat e stileve dhe dizajnit pa qetë](./styl.md), ripërdorni përparësisht toketë variabël të `Lg` dhe emrat e klasave `Btn`/`Badge`; `@import` midis komponentëve nuk lejohet.

## 5. Shkrimi i demonstrimit të pavarur dhe dokumentacionit

- Normat e demonstrimit shihen në [Udhezuesi i demonstrimit dhe debuggit](./demo.md), normat e fjalorëve dhe README në [Normat e shumëgjuhësisë dhe dokumentacionit](./i18n.md).

## 6. Testimi dhe miratimi vizual

1. Shtoni testet e njësi për komponentët e rinj në [ui.components.test.js](../../test/ui.components.test.js); kur ndryshojmë shtimin/hiqjen në `ui/` ose varësitë midis komponentëve, përditësoni sinkronisht [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) dhe [cli.test.js](../../test/cli.test.js).
2. Ekshebuto `bun test` për të verifikuar sjelljen e komponentëve, ndërtimin në dy hapa (`dl` -> `pub`), instalimin e varësisë `add` dhe ndërtimin e faqes demonstruese.
3. Ekshebuto `bun dev <Comp>` dhe `bun dev`, hap në shfletues `http://127.0.0.1:3000` dhe kontrollo pamjen e desktop-ut (`1280x800`) dhe atë mobile (`390x844`).

## 7. Përshqyrim i përsëritur dhe përkthim në shumë gjuhë

- Krahasoni me [Normat e kodit JS](../../skill/js.md) dhe [Normat e stilit dhe dizajnit të vazhdueshëm](./styl.md), pastaj ripërshqyrni kodin e përsëritur dhe konfliktet e emrave të klasave.
- Pasi të konfirmohen dokumentet dhe terma në kinezis, ekzeshuto `bun run tran` për të gjeneruar sinkronisht versionet në gjuhët e tjera.
