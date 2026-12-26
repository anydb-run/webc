# Component voor de 404-foutpagina

Een gecentreerde 404-melding met een interactief liquid-glass-spookje, inclusief oogvolging, het afvuren van woedelasers en een easter egg waarbij een klik het spookje laat ontploffen en weer tot leven brengt. De doel-URL en taal kunnen via `setHref` en `$i18n` op de huidige pagina worden gewijzigd.

## Belangrijke punten voor integratie

Voor statische sites volstaat het doorgeven van het adres van de startpagina. Wanneer een single-page application de terugknop moet overnemen, levert u `onHome(href, event)` aan. Roep `setHref(next)` aan na het wisselen van taal; de callback ontvangt het nieuwe adres. Roep `unmount()` aan bij het verlaten van de foutpagina.

## Gebruiksvoorbeeld

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parameters en retourwaarden

- `dom`: het containerelement waaraan de component wordt gekoppeld
- `home_href`: de URL van de link terug naar de startpagina, standaard `'/'`
- `onHome(href, event)`: optionele callback om klikken op de terugknop te onderscheppen (vaak gebruikt voor PJAX-navigatie)
- Retourwaarde `[setHref, unmount]`: `setHref(next_href)` werkt de link van de terugknop bij, `unmount()` ruimt de animatielus en de laser-/canvaslagen op en vernietigt de component
