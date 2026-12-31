# Procesi i zhvillimit të komponentëve

Arkitekturë katër-shtresëshe për ripërdorimin e komponentëve dhe cikël i mbyllur zhvillimi.

## 1. Ndarja në shtresa dhe ripërdorimi i kodit të përbashkët

- Shtresa e primitive të platformës [pkg/](../../../pkg/): ruan kompilatorin, primitivat e kohës së ekzekutimit dhe mjetet e ndërtimit; nuk përfshin tematikë vizuale apo logjikë biznesi
- Shtresa e mjeteve JS të thjeshta (`ui/<name>/`, emërtim camelCase, si [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): ruan sjelljet dhe logjikën e mjeteve JS të thjeshta që ripërdoren ndërmjet komponentëve; nuk përmban `_.styl` apo `demo/`, mund të përdoret si modul i nivelit të parë me `webc add` ose import i vetëm skedari përmes CDN-së, në faqen e demonstrimit klasifikohet sipas përdorimit në kategori si «Skriptë të thjeshtë» ose «Kërkesa dhe rrugëtim»
- Shtresa e komponentëve bazë të stilit (klasa `style`, emërtim PascalCase): si [Lg](../../../ui/Lg/) (tokenë dizajni dhe material xhami), [Bg](../../../ui/Bg/) (sfond i kanavacës pa ndërprerje), [Btn](../../../ui/Btn/) (sistem i unifikuar butonash), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` nuk eksporton asnjë JS, vetëm importon si efekt anësor `_.styl`-in e vet dhe komponentët bazë të stilit
- Shtresa e komponentëve të ndërveprimit dhe përmbajtjes (klasa `ui`, emërtim PascalCase): ripërdor komponentët bazë të stilit dhe modulet e mjeteve JS të thjeshta, eksporton ndërfaqe funksionesh të thjeshta për montim dhe kthen një handle çmontimi ose një koleksion kontrolluesish (kur ka shumë handle, `unmount` vendoset në fund; me 4 ose më shumë elemente kthehet objekt me emra)
- Shtresa e montimit të faqes së demonstrimit [site/](../../../site/): ruan konfigurimin e faqes [site.nt](../../../site/site.nt), skeletin Pug dhe skriptet hyrëse; ndërveprimet e përgjithshme, primitivat dhe renditja zhvendosen poshtë në `ui/` ose `pkg/`
- Renditja e përbashkët e demonstrimit [ui/_demo/](../../../ui/_demo/): direktorët me parashtesë `_` përdoren nga `demo/` e komponentëve për ripërdorimin e funksioneve të gjenerimit të të dhënave shembullore dhe stileve të përbashkëta të renditjes (si `.DemoRow`, `.DemoCol`, `.DemoMsg`); procesi i kompilimit dhe shpërndarjes i shpërfill automatikisht direktorët me parashtesë nën-vizore

## 2. Skafandra dhe planifikimi i direktorëve

- Përpara krijimit të ri, kontrolloni komponentët ekzistues në [ui/](../../../ui/) dhe [Kontrolle të shpejta të komponentëve](../../../skill/ls.md); aftësitë bazë që mund të ripërdoren ripërdoren ose zgjerohen me përparësi.
- Skafandra përditëson automatikisht [Grupet e komponentëve](../../../site/compGroup.js). Mjetet me emërtim camelCase vendosen në `cat_js`, komponentët me emërtim PascalCase në `cat_ui`; mund të përdoret edhe `--cat` për të specifikuar një grup ekzistues. Në rrënjën e depozitës ekzekutoni `bun new motionCurve` për të krijuar një komponent skripti të thjeshtë me emërtim camelCase. Skafandra gjeneron vetëm `_.js` dhe `i18n/zh/README.md`. Zëvendësoni funksionet shembullore, verifikoni veçmas importin e pavarur dhe thirrjen nga përdoruesi. Mund të referoheni te [ease](../../../ui/ease/) dhe [textSegment](../../../ui/textSegment/).
- Komponentët me stil dhe demonstrim përdorin emërtim PascalCase; ekzekutoni komandën e mëposhtme për të gjeneruar direktorin e plotë.

```sh
bun new Alert
```

- Konventat e strukturës së direktorëve:
  - `ui/<Comp>/_.js`: hyrja kryesore e komponentit
  - `ui/<Comp>/_.styl`: stili i komponentit
  - `ui/<Comp>/demo/`: hyrje e pavarur për parashikim dhe hyrje demonstrimi `demo/i18n/zh/_.nt` (`dl`/`pub` dhe `add` shpërfillen automatikisht)
  - `ui/<Comp>/i18n/zh/_.nt`: hyrjet në kinezisht të komponentit (përmbajnë vetëm tekstin që përdoret nga vetë komponenti)
  - `ui/<Comp>/i18n/zh/README.md`: dokumentacioni në kinezisht i komponentit
  - `ui/<Comp>/svg/`: ikonat SVG që përdor vetë komponenti (krihen sipas nevojës)

## 3. Shkrimi i logjikës së komponentit (`ui/<Comp>/_.js`)

- Përpara zhvillimit, lexoni [Standardet e kodit JS](../../../skill/js.md) (funksione të thjeshta pa `class`, funksione shigjetë, bashkim i deklarimeve `const`, ndryshore listash që përfundojnë me `_li`, komente në anglisht).
- Nyjet, kërkimet dhe pastrimi importohen në mënyrë të unifikuar nga [dom](../../../ui/dom/) (`../dom/_.js`):
  - Containerë dhe etiketa: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operacione dhe kërkime: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Ngjarje dhe çmontim: `$on`, `$esc`, `$root`, `$un` (bashkon disa funksione çmontimi dhe siguron pastrim idempotent), `$unPush` (mbledh vetëm handle opsionale çmontimi të tipit funksion)
- Nuk lejohen thirrje të drejtpërdrejta të `document.createElement`; gjatë pastrimit ose zëvendësimit të nën-nyjeve të listave dinamike përdorni `$rm` ose `$clear`, mos u mbështeteni te `.textContent = ''`, për të siguruar sjellje të njëjtë në shfletues dhe në mjediset e testimit pa kokë.
- Komponentët nuk duhet të bëjnë drejtpërdrejt kërkesa biznesi. Interfaçat e domosdoshme i kalojnë si argumente sipas pozicionit te `init(load, submit)`; kthimet e një funksioni opsional të njëjtë i kalojnë njëherësh sipas pozicionit te `setXxx(a, b, c)`, duke regjistruar dhe çregjistruar të gjithë grupin. Demonstrimi siguron të dhëna lokale, ndërsa faqja zyrtare i injekton vetë kthimet e kërkesave. Për një shembull të plotë, shihni [Udhëzuesi i zhvillimit të komponentëve](../../../skill/webc.md).
- Komponentet që pranojnë lista ose etiketa nga jashtë duhet të mbështesin ngarkuesin `(lang) => ...` ose të ofrojnë trajtues për përditësim në vend si `init(title, item_li)`. Gjendja e pavarur përditësohet përmes `setActive`, duke siguruar që ndërrimi i gjuhës të sjellë ndryshime të sinkronizuara pa rifreshim dhe të ruajë gjendjen e ndërveprimit të përdoruesit (shih [Specifikimet për shumë gjuhë dhe dokumentacion](./i18n.md)).
- Varësitë ndërkombonent importohen drejtpërdrejt me shtigje relative (p.sh. `import '../Btn/_.js'` ose `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../../pkg/cli/src/cmd/dl.js) dhe `webc add` i zbledhin automatikisht varësitë transitive.

## 4. Shkruani stilet dhe ikonat (`ui/<Comp>/_.styl`)

- Ndiqni [Specifikimet e stilit dhe dizajnit pa ndërprerje](./styl.md), duke i dhënë përparësi ripërdorimit të tokenëve të variablave `Lg` dhe emrave të klasave `Btn`/`Badge`; ndalohet `@import` ndërkombonent.

## 5. Shkruani demonstrimin e pavarur dhe dokumentacionin

- Specifikimet e demonstrimit gjenden në [Udhëzuesi për demonstrim dhe debug](./demo.md); specifikimet për hyrjet dhe README gjenden në [Specifikimet për shumë gjuhë dhe dokumentacion](./i18n.md).

## 6. Testimi dhe pranimi vizual

1. Shtoni testime njësi për komponentin e ri në [ui.component.test.js](../../../test/ui.component.test.js); kur shtohen ose hiqen skedarë në direktorin `ui/` ose ndryshojnë varësitë ndërkombonent, përditësoni njëkohësisht [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) dhe [cli.test.js](../../../test/cli.test.js).
2. Ekshekutoni `bun test` për të verifikuar sjelljen e komponentit, ndërtimin me dy faza (`dl` -> `pub`), instalimin e varësive me `add` dhe ndërtimin e faqes së demonstrimit.
3. Ekshekutoni `bun dev <Comp>` dhe `bun dev`, pastaj hapni `http://127.0.0.1:3000` në shfletues për të kontrolluar versionin për desktop (`1280x800`) dhe atë për celular (`390x844`).

## 7. Rishikimi dhe përkthimi në shumë gjuhë

- Krahasojeni me [Specifikimet e kodit JS](../../../skill/js.md) dhe [Specifikimet e stilit dhe dizajnit pa ndërprerje](./styl.md) për të kontrolluar kodin e përsëritur dhe konfliktet e emrave të klasave.
- Pas konfirmimit të përfundimit të dokumentacionit dhe hyrjeve në kinezisht, ekshekutoni `bun run tran` për të gjeneruar njëkohësisht versionet në gjuhët e tjera.
