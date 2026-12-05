# Lettvekta container for virtuelt overlagde rullefelt på begge endar

Skjul dei opphavlege rullingsskrollene og teikn flytande, dra-og-slipp-gliderar langs både den horisontale og vertikale aksen, med kompatibilitet for Web og Lynx `scroll-view`.

## Bruksempel

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametrar og returverdiar

- `dom`：vertnoder med fast høgd eller breidd
- `axis`：Rulleretning, `'v'` (vertikalt) eller `'h'` (horisontalt)
- legg til eit stilklasse-namn
- Returnerer `[inner, unmount, sync]`: innhaldskontainaren, destruksjonsfunksjonen og funksjonen for å rekalkulere storleiken
