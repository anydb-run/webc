# 404-fejlside-komponent

En centralt placeret 404-besked med en interaktiv lille spøgelse i flydende glas, der kan følge med med øjnene, affyre vredeslaser og eksplodere samt genopstå ved klik. Understøtter skift af måladresse og sprog på stedet via `setHref` og `$i18n`.

## Brugseksempel

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parametre og returværdier

- `dom`: Mål-beholderen for montering
- `home_href`: Linkadresse til startsiden, som standard `'/'`
- `onHome(href, event)`: Valgfri callback til at fange klik på tilbage-knappen (bruges ofte til PJAX-omdirigering)
- Returværdi `[setHref, unmount]`: `setHref(next_href)` opdaterer tilbage-knappens link, `unmount()` rydder animationsloopet, laser-/canvas-lagene og destruerer komponenten
