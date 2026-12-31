# Jargrupojita datuma-karta tempolinia navigado

Listo de datumbuloj grupigitaj laŭ jaro por blogaj artikolloj kaj versia ĵurnalo; sur labortabla ekrano ĝi estas fiksita flanka panelo, dum sur malvasta ekrano (`<= 860px`) ĝi degeneras al ordinara listo laŭ paĝlarĝo; subtenas CSR-renderadon kaj SSG-statan hidratadon.

## Ĉefaj punktoj de integriĝo

La tempolinio uzas grupan liston kiel datumfonton. Post transdono de `onPick(href, name)`, la aplikaĵo prizorgas la transiron. `init(title, group_li)` samtempe ĝisdatigas la titolon, la jargrupojn kaj la totalan nombron. `setActive(indexOrHref)` aparte ĝisdatigas la nunan elementon. Por statika paĝo sufiĉas voki `timelineHydrate(root)` por transpreni la etikedan filtradon.

## Ekzemplo de uzo

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blogo', [
  ['2026', [['Lanĉo de la motoro', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Progresiva hidratado de statika DOM (pendanta etikedfiltrilo)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametroj kaj eksportoj

- `Timeline(dom, onPick = null, extraRender = null)` redonas `[init, setActive, unmount]`.
- `init(title, group_li)` ĝisdatigas la titolon, la grupojn kaj la nombron. Ĉiu grupo estas `[jaro, listo de artikoloj]`, kaj ĉiu artikolo estas `[titolo, dato, ligilo, ĉu elektita, ISO-dato]`; la ligilo defaŭlte estas malplena ĉeno, la elekto defaŭlte estas malvera, kaj kiam la ISO-dato estas preterlasita oni uzas la montratan datotekston.
- `setActive(indexOrHref)` ĝisdatigas la nunan elementon laŭ la indekso ekde nulo aŭ laŭ la ligila adreso. Post transdono de `onPick(href, name)`, klako sur karto malhelpas la originan transiron kaj vokas la retrovokon; post kiam la retrovoko redonas, la aplikaĵo decidas pri la navigado.
- `extraRender(act)` ĉe la unua muntado ricevas la nodon de la agadregiono; oni povas aldoni butonojn aŭ komponantojn kaj redoni funkcion por purigado.
- Nomita eksporto `timelineHydrate(root)`: ĝi hidratigas la de SSR rekte eligitan `.TagFilter`-falmenuon al `ui/TagFilter`, kaŝas laŭ la `data-tag` de la karto la neĝustajn kartojn kaj la malplenajn jarojn, kaj redonas funkcion por malmuntado.
