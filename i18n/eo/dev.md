# Proceso de komponantevolvado

Arkitekturo de kvar tavoloj de komponantoj por repeluzo kaj fermita evoluiga ciklo.

## 1. Tavoligo kaj repeluzo de komuna kodo

- Tavolo de platformaj primitivoj [pkg/](../../pkg/): enhavas DOM-primitivojn, reaktivajn mekanismojn, kompililojn kaj konstruilojn; ne enhavas vidajn temojn nek komercan logikon
- Tavolo de puraj JS-iloj (`ui/<name>/`, kun kamelkaza nomado, ekzemple [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): enhavas purajn JS-agmanierojn kaj ilajn logikojn repeluzeblajn inter komponantoj; ne enhavas `_.styl` nek `demo/`, kaj povas partopreni kiel unuaranga modulo en `webc add`, CDN-importo de unu dosiero kaj en la kategorio «Puraj JS-iloj» de la prezenta retejo
- Baza stilkomponanta tavolo (klaso `style`, granda kamela nomado): ekzemple [Lg](../../ui/Lg/) (dezajnaj tokenoj kaj vitra materialo), [Bg](../../ui/Bg/) (senŝova kanvasa fono), [Btn](../../ui/Btn/) (unueca butona sistemo), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` enhavas neniun JS-eksporton, ĝi nur faras flank-efikajn importojn de sia propra `_.styl` kaj de la bazaj stilkomponantoj
- Tavolo de interaga kaj enhava komponantoj (klasoj `ui`, kun grandkaza nomado): repeluzas bazstilajn komponantojn kaj purajn JS-ilajn modulojn, eksportas interfacojn de puraj funkcioj por montado kaj redonas malmontajn funkcipoktaĵojn aŭ kontrolajn kolektojn (kiam temas pri pluraj funkcipoktaĵoj, `unmount` troviĝas fine; por kvar aŭ pli da elementoj, redonas nomitan objekton)
- Tavolo de kunmetado de la prezenta retejo [site/](../../site/): konservas paĝajn agordojn [site.nt](../../site/site.nt), Pug-ostojn kaj enirajn skriptojn; ĉiuj ĝeneralaj interagoj, primitivoj kaj aranĝoj estas movitaj malsupren al `ui/` aŭ `pkg/`
- Kunhara demonstra aranĝo [ui/_demo/](../../ui/_demo/): direktorioj kun prefikso `_` estas uzataj nur por repeluzi komunajn aranĝajn stilojn en la `demo/`-direktorioj de komponantoj (ekzemple `.DemoRow`, `.DemoCol`, `.DemoMsg`); la kompila kaj distribuiga procezo aŭtomate ignoras direktoriojn kun prefikso `_`

## 2. Skafaldado kaj direktoria planado

- Antaŭ ol krei novan komponanton, unue kontrolu la ekzistantajn komponantojn en [ui/](../../ui/) kaj la [Indekson de komponantoj](./README.md#内置组件); antaŭe repeluzu aŭ etendu disponeblajn bazajn kapablojn.
- Plenumu la komandon por generi la direktorian skeleton; uzu grandkazan (PascalCase) nomadon por komponantonomoj:

```sh
bun new Alert
```

- Konvencioj pri direktoria strukturo:
  - `ui/<Comp>/_.js`: ĉefa enirejo de la komponanto
  - `ui/<Comp>/_.styl`: stiloj de la komponanto
  - `ui/<Comp>/demo/`: sendependa enirejo por antaŭrigardo kaj demonstraĵaj eniroj en `demo/i18n/zh/_.nt` (`dl`, `pub` kaj `add` aŭtomate ignoras ilin)
  - `ui/<Comp>/i18n/zh/_.nt`: ĉinlingvaj eniroj de la komponanto (enhavu nur la tekstojn uzatajn de la komponanto mem)
  - `ui/<Comp>/i18n/zh/README.md`: ĉinlingva dokumentado de la komponanto
  - `ui/<Comp>/svg/`: SVG-ikonoj uzataj de la komponanto mem (kreu laŭbezone)

## 3. Verkado de komponanta logiko (`ui/<Comp>/_.js`)

- Antaŭ la evoluigo legu la [Normojn pri JS-kodo](../../skill/js.md) (puraj funkcioj sen `class`, sagformaj funkcioj, kunmetitaj `const`-deklaracioj, listaj variabloj finiĝantaj per `_li` kaj komentoj en la angla).
- Nodoj, serĉoj kaj purigado estas uniforme importataj kiel primitivoj el [dom](../../ui/dom/) (`../dom/_.js`):
  - Konteniloj kaj etikedoj: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operacioj kaj serĉado: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Eventoj kaj malmontado: `$on`, `$esc`, `$root`, `$un` (kunigas plurajn malmontajn funkciojn kaj garantias potencan purigon)
- Malpermesite estas rekte voki `document.createElement`; por purigi aŭ anstataŭigi subnodojn de dinamika listo, uzu `$rm` aŭ `$clear`, anstataŭ dependi de `.textContent = ''`, por certigi kongruan konduton en retumiloj kaj senĉefaj testmedioj.
- Disigu la datuman interfacon de la malantaŭa sistemo; datumakiro kaj stataj revokoj estu transdonataj per parametroj. Komponantoj, kiuj akceptas eksterajn listojn aŭ etikedojn, devas subteni ŝarĝilon de formo `(lang) => ...` aŭ provizi lokajn ĝisdatigajn funkcipoktaĵojn kiel `setList`, `setLabels` aŭ `setTitle`, por ke ŝanĝo de lingvo estu sinkronigata sen refreŝigo kaj konservu la interagan staton de la uzanto (vidu [Normojn pri pluraj lingvoj kaj dokumentado](./i18n.md) por detaloj).
- Importu interkomponantajn dependojn rekte per relativaj vojoj (ekzemple `import '../Btn/_.js'` aŭ `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) kaj `webc add` aŭtomate analizos kaj transdonos la dependojn.

## 4. Verkado de stiloj kaj ikonoj (`ui/<Comp>/_.styl`)

- Sequu la [Normojn pri stiloj kaj senfenda dezajno](./styl.md), antaŭe repeluzu la variablajn ŝlosilojn de `Lg` kaj la klasojn de `Btn`/`Badge`, kaj malpermesite estas uzi `@import` inter komponantoj.

## 5. Verkado de sendependa demonstraĵo kaj dokumentado

- La normoj pri demonstraĵoj troviĝas en la [Gvidilo pri demonstraĵoj kaj erarĝustigo](./demo.md); la normoj pri eniroj kaj README troviĝas en la [Normoj pri pluraj lingvoj kaj dokumentado](./i18n.md).

## 6. Testado kaj vizuala akceptado

1. Aldonu unuotestojn por la nova komponanto en [ui.components.test.js](../../test/ui.components.test.js); kiam oni aldonas aŭ forigas dosierojn en la direktorio `ui/` aŭ ŝanĝas interkomponantajn dependojn, samtempe ĝisdatigu [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) kaj [cli.test.js](../../test/cli.test.js).
2. Rulu `bun test` por verigi la konduton de la komponantoj, la duŝtapan konstruadon (`dl` -> `pub`), la instalon de dependecoj per `add` kaj la konstruadon de la demonstracia retejo.
3. Rulu `bun dev <Comp>` kaj `bun dev`, poste malfermu `http://127.0.0.1:3000` en la retumilo por kontroli la labortablan version (`1280x800`) kaj la poŝtelefonan version (`390x844`).

## 7. Rekontrolo kaj plurlingva tradukado

- Kontrole kontraŭ [la normoj por JS-kodo](../../skill/js.md) kaj [la normoj pri stilo kaj senjunta dezajno](./styl.md) por rekontroli dublan kodon kaj konfliktojn inter klasnomoj.
- Post kiam la ĉinlingva dokumentaro kaj terminaro estos finitaj, rulu `bun run tran` por samtempe generi la versiojn en la ceteraj lingvoj.
