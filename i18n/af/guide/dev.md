# Komponentontwikkelingsproses

Vierlaagse herbruikbare-komponentargitektuur en geslote ontwikkelingslus.

## 1. Laagindeling en hergebruik van gemeenskaplike kode

- Platformprimitiewlaag [pkg/](../../../pkg/): Behou die compiler, tydraamprimitiewe en bouhulpmiddels; skryf geen visuele temas of sake-logika nie
- Suivere JS-hulpmiddellaag（`ui/<name>/`, in klein-kameelnaamnotasie, byv. [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)）: Behou suivere JS-gedrag en hulpmiddelloë wat oor komponente heen hergebruik word; bevat geen `_.styl` of `demo/` nie, en kan as 'n eersteklasmodule by `webc add` en enkel-lêer-CDN-invoer betrokke word. Op die vertoonwebwerf word dit volgens gebruik in kategorieë soos 「Suivere Skrifte」 of 「Versoeke en Roteerders」 ingedeel
- Basiskomponentlaag vir styl (`style`-klas, PascalCase-naamstelling): byv. [Lg](../../../ui/Lg/) (ontwerptokens en glasagtige materiaal), [Bg](../../../ui/Bg/) (naatlose doek-agtergrond), [Btn](../../../ui/Btn/) (gekonsolideerde knopsisteem), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` bevat geen JS-uitvoere nie, maar verrig slegs newe-effek-invoeringe van sy eie `_.styl` en die basiskomponente
- Interaksie- en inhoudskomponentlaag（`ui`-klasse, groot-kameelnaamgewing）: hergebruik basisstylkomponente en suivere JS-hulpmiddelmodules; voer suivere funksies as montereerinterfaces uit wat ontmonteerhanteerders of beheerversamelings teruggee（by meer as een hanteerder gaan `unmount` laaste; met 4 of meer items word 'n benoemde objek teruggegee）
- Vertoonwebwerf-saamstellingslaag [site/](../../../site/): behou bladsykonfigurasie [site.nt](../../../site/site.nt), Pug-raamwerk en instapskripte; alle algemene interaksies, primitiewe en uitlegte word na `ui/` of `pkg/` verskuif
- Gedeelde vertoonopmaak [ui/_demo/](../../../ui/_demo/): Die `_`-voorvoegsel-gids dien vir komponente se `demo/`-gids om voorbeelddatagenereringsfunksies en algemene uitlegstile (soos `.DemoRow`, `.DemoCol`, `.DemoMsg`) te hergebruik; die kompilasie- en verspreidingsproses ignoreer outomaties gidsse met 'n onderstreep-voorvoegsel

## 2. Skelet en mappie-ontwerp

- Voordat 'n nuwe komponent geskep word, kyk eers na die bestaande komponente in [ui/](../../../ui/) en die [komponentindeks](../README.md#ingeboude-komponente); hergebruik of breid beskikbare basiskapasiteite eers uit.
- Die skouwerk se [komponentgroepering](../../../site/compGroup.js) word otomaties opgedateer. Klein-telegrafiese hulpprogramme word na `cat_js` ingesorteer; groot-telegrafiese komponente word na `cat_ui` ingesorteer. `--cat` kan ook gebruik word om 'n bestaande groep aan te dui. Voer `bun new motionCurve` uit in die repository se worteldirectory om 'n klein-telegrafiese suiwer skrikkomponent te skep. Die skouwerk genereer slegs `_.js` en `i18n/zh/README.md`. Vervang die voorbeelfunksie en verifieer onafhanklike invoer en werklike aanroeper afsonderlik. Verwys na [ease](../../../ui/ease/) en [textSegment](../../../ui/textSegment/).
- Komponente met styl en demo gebruik hoof-kamelkasnaamgewing; voer die volgende opdrag uit om die volledige map te genereer.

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

- Lees voor ontwikkeling die [JS-koderingsstandaard](../../../skill/js.md)（suivere funksies sonder `class`, pylfunksies, saamgevoegde `const`-verklaars, lysvariabele wat met `_li` eindig, en Engelse kommentaar）.
- Knoeste, navrae en opruiming word konsekwent vanuit [dom](../../../ui/dom/) (`../dom/_.js`) as primitiewe ingevoer:
  - Behouders en etikette: `$div`、`$b`、`$btn`、`$span`、`$a`、`$img`、`$scroll`、`$new`
  - Bediening en navrae: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Gebeurtenisse en afkoppel: `$on`, `$esc`, `$root`, `$un` (versamel verskeie afkoppelfunksies en verseker idempotente skoonmaak), `$unPush` (versamel slegs opsionele afkoppelhandelinge van funksietipe)
- Moenie `document.createElement` direk aanroep nie; gebruik `$rm` of `$clear` om dinamiese subnodusse in 'n lys skoon te maak of te vervang, en moenie op `.textContent = ''` staatmaak nie, sodat die gedrag in blaaie en koplose toetsomgewings konsekwent bly.
- Komponente mag nie direk sake-aanvrae stuur nie. Verpligte koppelvlakke word per posisie aan `init(load, submit)` oorgegee; terugbels vir dieselfde opsionele funksie word per posisie in een keer aan `setXxx(a, b, c)` oorgegee, en as 'n volledige groep geregistreer en gederegistreer. Demos verskaf plaaslike data; produksielokale spuit hul eie aanvraag-terugbels in. Volledige voorbeelde in [Komponent-ontwikkelingsgids](../../../skill/webc.md).
- Komponente wat eksterne lyste of etikette aanvaar, moet 'n `(lang) => ...`-laaier ondersteun of 'n plaaslike-opdateringshanteerder soos `init(title, item_li)` verskaf. Onafhanklike toestande word deur `setActive` opgedateer sodat taalwisseling sonder 'n verversing sinchronies veranderings aanbring en die gebruiker se interaksietoestand behou (sien [Multitale- en Dokumentasienorm](./i18n.md) vir besonderhede).
- Voer komponentoorskrydende afhanklikhede direk met relatiewe paaie in（byvoorbeeld `import '../Btn/_.js'` of `import scrollHide from '../scrollHide/_.js'`）; [dl.js](../../../pkg/cli/src/cmd/dl.js) en `webc add` sal transitive afhanklikhede outomaties ontleed.

## 4. Skryf style en ikone（`ui/<Comp>/_.styl`）

- Volg die [Styl- en naatlose-ontwerpstandaard](./styl.md), hergebruik eers `Lg`-variabeltokens en `Btn`/`Badge`-klassename, en moenie `@import` oorkomponent heen gebruik nie.

## 5. Skryf onafhanklike vertonings en dokumentasie

- Sien die [Vertonings- en opsporingsgids](./demo.md) vir vertoonstandaarde, en die [Meertal- en dokumentasiestandaard](./i18n.md) vir terme- en README-standaarde.

## 6. Toetsing en visuele aanvaarding

1. Voeg eenheidstoetse vir nuwe komponente in [ui.component.test.js](../../../test/ui.component.test.js) by; indien byvoeging of verwydering in die `ui/`-gids of veranderinge aan interkomponent-afhanklikhede betrokke is, werk [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) en [cli.test.js](../../../test/cli.test.js) gelyktydig op.
2. Voer `bun test` uit om komponentgedrag te verifieer, die tweestap-bouproses (`dl` -> `pub`), `add`-afhanklikheidsinstallasie en die bou van die vertoonwebwerf.
3. Voer `bun dev <Comp>` en `bun dev` uit, en open `http://127.0.0.1:3000` in die blaaier om die skryfborde-weergawe (`1280x800`) en die mobiele weergawe (`390x844`) te kontroleer.

## 7. Hersiening en multitaal-vertalings

- Hersien volgens [JS-kodestandaarde](../../../skill/js.md) en [Styl- en naatlose-ontwerpstandaarde](./styl.md) vir dubbele kode en klassenambotsings.
- Nadat die Chinese dokumentasie en inskrywings finaliseer is, voer `bun run tran` uit om die oorblywende taalweergawes gelyktydig te genereer.
