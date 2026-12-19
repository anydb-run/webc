# Komponent för 404-felsida

Interaktiv komponent med centrerat 404-meddelande och en liten spöfigur i flytande glas, inklusive ögonglömskap, ilsken laseravfyrning och ett påskägg där klick får den att explodera och återuppstå. Stöder att byta måladress och språk på plats via `setHref` och `$i18n`.

## Viktiga punkter för anslutning

För statiska webbplatser räcker det att ange startsidans adress. När en SPA-app behöver ta över returhanteringen, tillhandahåll `onHome(href, event)`. Efter språkbyte anropas `setHref(next)`, och callback-funktionen får den nya adressen. När du lämnar felsidan anropas `unmount()`.

## Användningsexempel

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parametrar och returvärden

- `dom`: Målbehållarelement för montering
- `home_href`: Länkadress till startsidan, standard `'/'`
- `onHome(href, event)`: Valfri callback som avbryter klick på återgå-knappen (används ofta för PJAX-hopp)
- Returvärde `[setHref, unmount]`: `setHref(next_href)` uppdaterar länken på återgå-knappen, `unmount()` rensar animationsloopar, laser-/canvaslager och förstör komponenten
