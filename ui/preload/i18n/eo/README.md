# preload Antaŭŝargado de moduloj

`preload(loader)` revenigas `[load, peek]`. La ŝargado komenciĝas nur ĉe la unua alvoko de `load()`; samtempaj alvokoj por la sama modulo dividas unu Promise. Post malsukceso, la sekva alvoko rekomencas la ŝargadon. `peek()` sinkronice revenigas la jam ŝargitan modulon; se la ŝargado ankoraŭ ne estas finita, ĝi revenigas `undefined`.

`onIntent(button, load)` antaŭŝargas kiam la indikilo eniras, la butono estas premata, aŭ la klavaro akiras fokuson, kaj revenigas funkcion por nuligi la aŭskultadon. Oni rekomendas antaŭŝargi nur la modulon, atendi ĝis la uzanto klakas antaŭ ol peti la komercajn datumojn, kaj uzi `lazyView` aŭ `lazyDialog` por montri atendon kaj provon denove.

## Parametroj kaj eksportoj

- `loadCached(loader)` returnas ŝarĝan funkcion. La unua voko kaj samtempaj vokoj dividas la saman Promeson; post sukceso ĝi tuj returnas la kaŝitan valoron, kaj post malsukceso oni povas provi denove. Ĝi taŭgas por scenaroj, en kiuj necesas samtempe monti jam ŝarĝitajn komponantojn.
- `loadOnce(loader)` revenigas nur la ŝargan funkcion, kio taŭgas por butonoj kaj pop-fenestroj, kiuj ne bezonas sinkronan legadon de la rezulto. Samtempaj alvokoj dividas la saman Promise; post malsukceso oni povas provi denove.
- `preload(loader)`：`loader()` revenigas Promise aŭ atendindan rezulton de moduloimporto. `load()` revenigas la komunan ŝargan Promise; se la ŝargado malsukcesas, ĝi forigas la buferon por la sekva provo. `peek()` revenigas la jam kompletigitan modulon.
- `onIntent(el, load)`：aŭskultas la eventojn `pointerenter`, `pointerdown` kaj `focus` de `el` kaj alvokas `load()`; ĝi revenigas funkcion por nuligi la aŭskultadon. Kiam evento estas aktivigita, ŝargaj eraroj estas ignorataj; dum la oficiala ŝargado oni ankoraŭ povas denove alvoki `load()` kaj trakti la erarojn.
