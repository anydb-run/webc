# 404-feilside-komponent

En sentrert 404-melding med interaktiv komponent for en liten flytende glass-ånd, inkludert øyefølgning, sinte laserstråler og påskeegg med eksplosjon og gjenfødelse ved klikk. Støtter skifte av måladresse og språk på stedet via `setHref` og `$i18n`.

## Brukseksempel

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parametere og returverdier

- `dom`: Elementet i målbehelleren der komponenten monteres
- `home_href`: Lenkeadresse tilbake til startsiden, standard `'/'`
- `onHome(href, event)`: Valgfri callback som fanger opp klikk på tilbakeknappen (vanligvis brukt ved PJAX-oversprang)
- Returverdi `[setHref, unmount]`: `setHref(next_href)` oppdaterer lenken på tilbakeknappen, `unmount()` rydder opp i animasjonsløkka, laser-/canvas-lagene og ødelegger komponenten
