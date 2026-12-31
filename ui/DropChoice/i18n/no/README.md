# Pilbasert nedtrekkmeny for enkeltvalg

Kjør `webc add DropChoice`. Passer for å veksle mellom én modus ved siden av en fast tittel. Det valgte elementet vises med blå tekst og en SVG-pil til venstre. Når menyen åpnes på nytt, ligger fokus på det valgte elementet.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Logg inn med mobil', ['Logg inn med passord', 'Logg inn med SMS'], 0)
```

- `DropChoice(dom, pick_li, cls?)` mottar valgalternativene i rekkefølge. Standardstilen for utløsende knapp er `BtnIco`.
- `init(title, label_li, index?)` angir skjermlesernavn, valgalternativer og den valgte indeksen, som starter fra null. Første gang velges det første alternativet som standard. Ved språkbytte kan indeksen utelates for å bevare valget.
- Når et alternativ er valgt, lukkes menyen og den tilhørende tilbakekallingen kjøres. Pil opp og pil ned flytter fokuset, og Esc avbryter. `unmount()` fjerner knappen, panelet og lytterne.
- For engangsoperasjoner brukes [DropMenu](https://webc.site/zh/ui/DropMenu). For ikonruter brukes [DropGrid](https://webc.site/zh/ui/DropGrid).
