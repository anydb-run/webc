# Jaargroeperingsdatumkaarte-tydlynavigasie

'n Lys van datumkaarte wat per jaar gegroepeer is, gerig op blogartikellyste en weergawelogboeke; op lessenaars is dit 'n vasgesteekte sybalk, op smal skerms (`<= 860px`) word dit 'n gewone lys met die bladsy se breedte, en dit ondersteun CSR-aflewering en SSG-statiese hidrasie.

## Toegangspunte

Die tydlyn gebruik 'n gegroepeerde lys as databron. Nadat `onPick(href, name)` deurgegee is, hanteer die toepassing die oorskakeling. `init(title, group_li)` werk die titel, jaargroepe en totale telling sinchronies by. `setActive(indexOrHref)` werk slegs die huidige item by. Statiese bladsye hoef slegs `timelineHydrate(root)` aan te roep om die etiketfiltrering oor te neem.

## Gebruiksvoorbeeld

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Enjin-vrystelling', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Stapsgewyse hidrasie van statiese DOM (opgehangde etiket-uittrekkeursifilter)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parameters en uitvoer

- `Timeline(dom, onPick = null, extraRender = null)` gee `[init, setActive, unmount]` terug.
- `init(title, group_li)` werk die titel, groepe en telling by. Elke groep is `[jaar, artikellys]`, en elke artikel is `[titel, datum, skakel, of dit geselekteer is, ISO-datum]`. Die skakel is standaard 'n leë string, seleksie is standaard vals, en as die ISO-datum weggelaat word, word die vertoonde datumteks gebruik.
- `setActive(indexOrHref)` werk die huidige item by volgens die nulgebaseerde indeks of skakeladres. Nadat `onPick(href, name)` deurgegee is, verhoed 'n klik op 'n kaart die oorspronklike oorskakeling en roep die terugroepfunksie aan; nadat die terugroepfunksie terugkeer, bepaal die toepassing die navigasie.
- `extraRender(act)` ontvang die bedryfsone-knooppunt tydens die eerste montering; jy kan knoppies of komponente byvoeg en 'n skoonmaakfunksie teruggee.
- Genoemde uitvoer `timelineHydrate(root)`: hidreer die `.TagFilter`-aftrekkelys wat reguit deur SSR uitgelewer is na `ui/TagFilter`, verberg nie-ooreenstemmende kaarte en leë jare volgens die kaart se `data-tag`, en gee 'n de-monteringsfunksie terug.
