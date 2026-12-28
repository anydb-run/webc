# Nedtrekksmeny med pil for eitt val

Køyr `webc add DropChoice`. Passar til å skifte mellom éin modus ved sida av ein fast tittel. Det aktuelle elementet blir vist med blå tekst og ei SVG-pil til venstre. Når menyen blir opna på nytt, ligg fokuset på det aktuelle elementet.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Innlogging via mobil', ['Innlogging med passord', 'Innlogging med SMS'], 0)
```

- `DropChoice(dom, pick_li, cls?)` tek imot valtilbakekallingar i rekkjefølgje. Standardstilen for utløysarknappen er `BtnIco`.
- `init(title, label_li, index?)` stiller inn skjermlesarnamn, valtekst og indeks for det valde elementet, som byrjar på null. Ved første oppstart blir det første alternativet valt som standard. Når ein byter språk, kan ein utelata indeksen for å behalde valet.
- Når eit val er gjort, blir menyen lukka og den tilsvarande tilbakekallinga kalla. Piltastane opp og ned flyttar fokuset, og Esc avbryt. `unmount()` fjernar knappen, panelet og lyttarane.
- For engangsoperasjonar bruk [DropMenu](https://webc.site/zh/ui/DropMenu). For ikonruter bruk [DropGrid](https://webc.site/zh/ui/DropGrid).
