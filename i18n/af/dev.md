# Komponentontwikkelingsproses

Vierlaagse herbruikbare-komponentargitektuur en geslote ontwikkelingslus.

## 1. Laagindeling en hergebruik van gemeenskaplike kode

- Platformprimitiewelaag [pkg/](../../pkg/): Berg DOM-primitiewe, reaktiewe funksionaliteit, die kompilator en bouhulpmiddels; geen visuele temas of sake-logika word hier geskryf nie
- Suivere JS-hulpmiddellaag（`ui/<name>/`，klein-kameelnaamgewing, byv. [key](../../ui/key/)、[lazyMount](../../ui/lazyMount/)、[link](../../ui/link/)、[outTap](../../ui/outTap/)、[pjax](../../ui/pjax/)、[rx](../../ui/rx/)、[scrollHide](../../ui/scrollHide/)、[scrollSpy](../../ui/scrollSpy/)、[store](../../ui/store/)）: Berg oorkomponent-hergebruikte suivere JS-gedrag en hulpmiddelloëka; bevat nie `_.styl` of `demo/` nie; kan as 'n eersteklasmodule by `webc add`, CDN-eenlêer-import en die vertoonwebwerf se «Suivere JS-hulpmiddels»-kategorie gebruik word
- Basiskomponentlaag vir styl (`style`-klas, PascalCase-naamstelling): byv. [Lg](../../ui/Lg/) (ontwerptokens en glasagtige materiaal), [Bg](../../ui/Bg/) (naatlose doek-agtergrond), [Btn](../../ui/Btn/) (gekonsolideerde knopsisteem), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` bevat geen JS-uitvoere nie, maar verrig slegs newe-effek-invoeringe van sy eie `_.styl` en die basiskomponente
- Interaksie- en inhoudskomponentlaag（`ui`-klasse, groot-kameelnaamgewing）: hergebruik basisstylkomponente en suivere JS-hulpmiddelmodules; voer suivere funksies as montereerinterfaces uit wat ontmonteerhanteerders of beheerversamelings teruggee（by meer as een hanteerder gaan `unmount` laaste; met 4 of meer items word 'n benoemde objek teruggegee）
- Vertoonwebwerf-saamstellingslaag [site/](../../site/): behou bladsykonfigurasie [site.nt](../../site/site.nt), Pug-raamwerk en instapskripte; alle algemene interaksies, primitiewe en uitlegte word na `ui/` of `pkg/` verskuif
- Gedeelde vertoonuitleg [ui/_demo/](../../ui/_demo/): direktoeries met 'n `_`-voorvoegsel word slegs deur komponente se `demo/` gebruik om gemeenskaplike uitlegstyls te hergebruik（soos `.DemoRow`、`.DemoCol`、`.DemoMsg`）; die kompilasie- en verspreidingsproses ignoreer outomaties direktoeries met 'n onderstreep-voorvoegsel

## 2. Skelet en mappie-ontwerp

- Voordat 'n nuwe komponent geskep word, kyk eers na die bestaande komponente in [ui/](../../ui/) en die [komponentindeks](./README.md#ingeboude-komponente); hergebruik of breid beskikbare basiskapasiteite eers uit.
- Voer die opdrag uit om die mappieraamwerk te genereer; gebruik groot-kameelnaamgewing（PascalCase）vir komponentname:

```sh
bun new Alert
```

- Mappiestruktuurkonvensies:
  - `ui/<Comp>/_.js`: komponent se hoofinstappunt
  - `ui/<Comp>/_.styl`: komponent se style
  - `ui/<Comp>/demo/`: onafhanklike voorskou-instappunt en `demo/i18n/zh/_.nt`-vertoningsterme（`dl`/`pub` en `add` word outomaties geïgnoreer）
  - `ui/<Comp>/i18n/zh/_.nt`: komponent se Chinese terme（bevat slegs die teks wat die komponent self gebruik）
  - `ui/<Comp>/i18n/zh/README.md`: komponent se Chinese verklaringsdokumentasie
  - `ui/<Comp>/svg/`: komponent se eie SVG-ikone（skep indien nodig）

## 3. Skryf komponentlogika（`ui/<Comp>/_.js`）

- Lees voor ontwikkeling die [JS-koderingsstandaard](../../skill/js.md)（suivere funksies sonder `class`, pylfunksies, saamgevoegde `const`-verklaars, lysvariabele wat met `_li` eindig, en Engelse kommentaar）.
- Knoeste, navrae en opruiming word konsekwent vanuit [dom](../../ui/dom/) (`../dom/_.js`) as primitiewe ingevoer:
  - Behouders en etikette: `$div`、`$b`、`$btn`、`$span`、`$a`、`$img`、`$scroll`、`$new`
  - Bedienings en navrae: `$txt`、`$cls`、`$toggle`、`$attr`、`$get`、`$has`、`$find`、`$style`、`$add`、`$ins`、`$rm`、`$clear`
  - Gebeurtenisse en ontmontering: `$on`、`$esc`、`$root`、`$un`（bundel verskeie ontmonteerfunksies en verseker idempotente skoonmaak）
- Moenie `document.createElement` direk aanroep nie; gebruik `$rm` of `$clear` om dinamiese subnodusse in 'n lys skoon te maak of te vervang, en moenie op `.textContent = ''` staatmaak nie, sodat die gedrag in blaaie en koplose toetsomgewings konsekwent bly.
- Ontkoppel data-interfaces van die agterkant; dataverkryging en statusoproepe word deur parameters oorgedra. Komponente wat eksterne lyste of etikette aanvaar, moet 'n `(lang) => ...`-laaier ondersteun of plaaslike-opdateringshanteerders soos `setList`/`setLabels`/`setTitle` verskaf, sodat veranderinge sonder herlaai gesinkroniseer word en die gebruiker se interaksietoestand behoue bly wanneer taal gewissel word（sien [Meertal- en dokumentasiestandaard](./i18n.md) vir besonderhede）.
- Voer komponentoorskrydende afhanklikhede direk met relatiewe paaie in（byvoorbeeld `import '../Btn/_.js'` of `import scrollHide from '../scrollHide/_.js'`）; [dl.js](../../pkg/cli/src/cmd/dl.js) en `webc add` sal transitive afhanklikhede outomaties ontleed.

## 4. Skryf style en ikone（`ui/<Comp>/_.styl`）

- Volg die [Styl- en naatlose-ontwerpstandaard](./styl.md), hergebruik eers `Lg`-variabeltokens en `Btn`/`Badge`-klassename, en moenie `@import` oorkomponent heen gebruik nie.

## 5. Skryf onafhanklike vertonings en dokumentasie

- Sien die [Vertonings- en opsporingsgids](./demo.md) vir vertoonstandaarde, en die [Meertal- en dokumentasiestandaard](./i18n.md) vir terme- en README-standaarde.

## 6. Toetsing en visuele aanvaarding

1. Voeg eenheidstoetse vir die nuwe komponent by [ui.components.test.js](../../test/ui.components.test.js); wanneer `ui/`-direkteories bygevoeg of verwyder word, of wanneer komponentoorskrydende afhanklikhede verander, werk ook [site.test.js](../../test/site.test.js)、[dist.test.js](../../test/dist.test.js) en [cli.test.js](../../test/cli.test.js) betyds by.
2. Voer `bun test` uit om komponentgedrag te verifieer, die tweestap-bouproses (`dl` -> `pub`), `add`-afhanklikheidsinstallasie en die bou van die vertoonwebwerf.
3. Voer `bun dev <Comp>` en `bun dev` uit, en open `http://127.0.0.1:3000` in die blaaier om die skryfborde-weergawe (`1280x800`) en die mobiele weergawe (`390x844`) te kontroleer.

## 7. Hersiening en multitaal-vertalings

- Hersien volgens [JS-kodestandaarde](../../skill/js.md) en [Styl- en naatlose-ontwerpstandaarde](./styl.md) vir dubbele kode en klassenambotsings.
- Nadat die Chinese dokumentasie en inskrywings finaliseer is, voer `bun run tran` uit om die oorblywende taalweergawes gelyktydig te genereer.
