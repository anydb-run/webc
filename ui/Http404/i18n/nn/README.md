# Komponent for 404-feilside

Ein sentrert 404-varsel og ein interaktiv komponent med ein liten spøkelse i flytande glas. Han inneheld augen som følgjer peikaren, sinna laserfyr og eit påskeegg med eksplosjon og gjenfødelse ved klikk. Støttar å bytte måladresse og språk på staden med `setHref` og `$i18n`.

## Brukarsexempel

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parametrar og returverdiar

- `dom`: Elementet i behaldaren der komponenten skal festast
- `home_href`: Lenkja for å kome tilbake til hovudsidia, standard `'/'`
- `onHome(href, event)`: Valfri tilbakekallingsfunksjon som kan fange opp klikk på heimeknappen (vanlegvis brukt til PJAX-navigasjon)
- Returverdi `[setHref, unmount]`: `setHref(next_href)` oppdaterer lenkja for heimeknappen, medan `unmount()` ryddar opp i animasjonsløypa, laser- og lerretslaga og øydelegg komponenten
