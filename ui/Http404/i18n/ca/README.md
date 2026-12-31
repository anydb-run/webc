# Componente de pàgina d'error 404

Componente interactiu amb un petit fantasma de vidre líquid i un missatge 404 centrat, que inclou seguiment ocular, llançament de làsers d'ira i un ou de Pasqua d'explosió i renaixement en fer-hi clic. Permet canviar in situ l'adreça de destinació i l'idioma mitjançant `setHref` i `$i18n`.

## Punts clau de la integració

Per als llocs estàtics, només cal passar l'adreça de la pàgina d'inici. Si una aplicació d'una sola pàgina necessita gestionar l'operació de retrocés, proporcioneu `onHome(href, event)`. Després de canviar d'idioma, crideu `setHref(next)`; el callback rebra la nova adreça. En sortir de la pàgina d'error, crideu `unmount()`.

## Exemple d'ús

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Paràmetres i valors de retorn

- `dom`: element del contenidor on es muntarà el component
- `home_href`: adreça d'enllaç a la pàgina d'inici, per defecte `'/'`
- `onHome(href, event)`: callback opcional per interceptar els clics del botó de retrocés (sovint utilitzat per a redireccions PJAX)
- Valor de retorn `[setHref, unmount]`: `setHref(next_href)` actualitza l'enllaç del botó de retrocés, i `unmount()` neteja el bucle d'animació, les capes del làser i del canvas, i destrueix el component
