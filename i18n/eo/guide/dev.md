# Proceso de komponantevolvado

Arkitekturo de kvar tavoloj de komponantoj por repeluzo kaj fermita evoluiga ciklo.

## 1. Tavoligo kaj repeluzo de komuna kodo

- Platforma prunto-tavolo [pkg/](../../../pkg/): enhavas kompilojn, rultempajn pruntojn kaj konstruilojn; sen vidaj temoj aŭ komerca logiko
- Tavo de puraj JS-iloj (`ui/<name>/`, malgranda-kamela nomado, ekzemple [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): enhavas interkomponente reuzeblajn purajn JS-agmanierojn kaj ilajn logikojn; ne enhavas `_.styl` nek `demo/`, povas partopreni kiel unuaranga modulo en `webc add` aŭ esti importata kiel unuopa CDN-dosiero; en la prezenta retejo klasifikata laŭ celo sub kategorioj kiel «Puraj skriptoj» aŭ «Petado kaj rutado»
- Baza stilkomponanta tavolo (klaso `style`, granda kamela nomado): ekzemple [Lg](../../../ui/Lg/) (dezajnaj tokenoj kaj vitra materialo), [Bg](../../../ui/Bg/) (senŝova kanvasa fono), [Btn](../../../ui/Btn/) (unueca butona sistemo), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` enhavas neniun JS-eksporton, ĝi nur faras flank-efikajn importojn de sia propra `_.styl` kaj de la bazaj stilkomponantoj
- Tavolo de interaga kaj enhava komponantoj (klasoj `ui`, kun grandkaza nomado): repeluzas bazstilajn komponantojn kaj purajn JS-ilajn modulojn, eksportas interfacojn de puraj funkcioj por montado kaj redonas malmontajn funkcipoktaĵojn aŭ kontrolajn kolektojn (kiam temas pri pluraj funkcipoktaĵoj, `unmount` troviĝas fine; por kvar aŭ pli da elementoj, redonas nomitan objekton)
- Tavolo de kunmetado de la prezenta retejo [site/](../../../site/): konservas paĝajn agordojn [site.nt](../../../site/site.nt), Pug-ostojn kaj enirajn skriptojn; ĉiuj ĝeneralaj interagoj, primitivoj kaj aranĝoj estas movitaj malsupren al `ui/` aŭ `pkg/`
- Komunaj demonstraciaj aranĝoj [ui/_demo/](../../../ui/_demo/): direktorioj kun substreketa prefikso `_` uzataj por reuzi ekzemplajn datumgenerajn funkciojn kaj publikajn aranĝajn stilojn de komponentaj `demo/` (ekzemple `.DemoRow`, `.DemoCol`, `.DemoMsg`); la kompila kaj distribuada procezo aŭtomate ignoras direktoriojn kun substreketa prefikso

## 2. Skafaldado kaj direktoria planado

- Antaŭ ol krei novan komponanton, unue kontrolu la ekzistantajn komponantojn en [ui/](../../../ui/) kaj la [Indekson de komponantoj](../README.md#内置组件); antaŭe repeluzu aŭ etendu disponeblajn bazajn kapablojn.
- Ŝablontekniko aŭtomate ĝisdatigas [komponentan grupon](../../../site/compGroup.js). Iloj kun malgranda kamelpozio apartenas al `cat_js`, komponentoj kun granda kamelpozio al `cat_ui`; ankaŭ eblas uzi `--cat` por indiki ekzistantan grupon. Rulu `bun new motionCurve` en la radika katalogo de la repozitorio por krei puran skriptan komponanton kun malgranda kamelpozio. La ŝablontekniko generas nur `_.js` kaj `i18n/zh/README.md`. Anstataŭigu la ekzemplajn funkciojn kaj kontrolu aparte la sendependan importadon kaj la realan uzanton. Oni povas konsulti [ease](../../../ui/ease/) kaj [textSegment](../../../ui/textSegment/).
- Komponentoj kun stiloj kaj demonstradoj estas nomataj per granda kamelkazo; rulu la sekvan komandon por generi la plenan dosieraron.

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

- Antaŭ la evoluigo legu la [Normojn pri JS-kodo](../../../skill/js.md) (puraj funkcioj sen `class`, sagformaj funkcioj, kunmetitaj `const`-deklaracioj, listaj variabloj finiĝantaj per `_li` kaj komentoj en la angla).
- Nodoj, serĉoj kaj purigado estas uniforme importataj kiel primitivoj el [dom](../../../ui/dom/) (`../dom/_.js`):
  - Konteniloj kaj etikedoj: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operacioj kaj serĉoj: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Eventoj kaj maldungoj: `$on`, `$esc`, `$root`, `$un` (agregas plurajn maldungajn funkciojn kaj garantias potencajn purigajn operaciojn), `$unPush` (kolektas nur funkcitipajn opciajn maldungajn traktantojn)
- Malpermesite estas rekte voki `document.createElement`; por purigi aŭ anstataŭigi subnodojn de dinamika listo, uzu `$rm` aŭ `$clear`, anstataŭ dependi de `.textContent = ''`, por certigi kongruan konduton en retumiloj kaj senĉefaj testmedioj.
- Komponentoj ne rajtas rekte sendi negozajn petojn. Necesaj interfacoj transdonatas laŭ pozicio al `init(load, submit)`, kaj la revokeblaĵoj de la sama elektebla funkcio transdonatas laŭ pozicio unufoje al `setXxx(a, b, c)`, registataj kaj deregistritaj kiel grupo. La demo provizas lokajn datumojn; la oficiala retejo mem enigas petajn revokeblaĵojn. Por plena ekzemplo, vidu [Gvidilo por Komponenta Disvolvo](../../../skill/webc.md).
- Komponentoj, kiuj akceptas eksterajn listojn aŭ etikedojn, devas subteni ŝarĝilon de formo `(lang) => ...` aŭ disponigi lokajn ĝisdatigan traktanton kiel `init(title, item_li)`; sendependa stato estas ĝisdatigata per `setActive`, por certigi ke dum lingva ŝanĝo la ŝanĝoj sinkroniĝas sen refreŝigo kaj la interaga stato de la uzanto restas konservita (vidu [Multilingvaj kaj Dokumentaj Normoj](./i18n.md) por detaloj).
- Importu interkomponantajn dependojn rekte per relativaj vojoj (ekzemple `import '../Btn/_.js'` aŭ `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../../pkg/cli/src/cmd/dl.js) kaj `webc add` aŭtomate analizos kaj transdonos la dependojn.

## 4. Verkado de stiloj kaj ikonoj (`ui/<Comp>/_.styl`)

- Sequu la [Normojn pri stiloj kaj senfenda dezajno](./styl.md), antaŭe repeluzu la variablajn ŝlosilojn de `Lg` kaj la klasojn de `Btn`/`Badge`, kaj malpermesite estas uzi `@import` inter komponantoj.

## 5. Verkado de sendependa demonstraĵo kaj dokumentado

- La normoj pri demonstraĵoj troviĝas en la [Gvidilo pri demonstraĵoj kaj erarĝustigo](./demo.md); la normoj pri eniroj kaj README troviĝas en la [Normoj pri pluraj lingvoj kaj dokumentado](./i18n.md).

## 6. Testado kaj vizuala akceptado

1. Aldonu unittestojn de la novaj komponentoj en [ui.component.test.js](../../../test/ui.component.test.js); kiam temas pri aldonado aŭ forigo en la dosieraro `ui/` aŭ ŝanĝo de interkomponentaj dependeblecoj, aktualigu samtempe [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) kaj [cli.test.js](../../../test/cli.test.js).
2. Rulu `bun test` por verigi la konduton de la komponantoj, la duŝtapan konstruadon (`dl` -> `pub`), la instalon de dependecoj per `add` kaj la konstruadon de la demonstracia retejo.
3. Rulu `bun dev <Comp>` kaj `bun dev`, poste malfermu `http://127.0.0.1:3000` en la retumilo por kontroli la labortablan version (`1280x800`) kaj la poŝtelefonan version (`390x844`).

## 7. Rekontrolo kaj plurlingva tradukado

- Kontrole kontraŭ [la normoj por JS-kodo](../../../skill/js.md) kaj [la normoj pri stilo kaj senjunta dezajno](./styl.md) por rekontroli dublan kodon kaj konfliktojn inter klasnomoj.
- Post kiam la ĉinlingva dokumentaro kaj terminaro estos finitaj, rulu `bun run tran` por samtempe generi la versiojn en la ceteraj lingvoj.
