# Componente della pagina di errore 404

Un componente interattivo con un messaggio 404 centrato e un piccolo fantasma in vetro liquido, che include il tracciamento oculare, il lancio di laser furiosi e un easter egg di esplosione e rigenerazione al clic. Supporta il cambio in loco dell'indirizzo di destinazione e della lingua tramite `setHref` e `$i18n`.

## Punti chiave dell'integrazione

Per un sito statico è sufficiente passare l'URL della home page. Se un'app a pagina singola deve intercettare l'operazione di ritorno, fornire `onHome(href, event)`. Dopo il cambio lingua chiamare `setHref(next)`; il callback riceverà il nuovo indirizzo. Quando si lascia la pagina di errore, chiamare `unmount()`.

## Esempio di utilizzo

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parametri e valori di ritorno

- `dom`: elemento contenitore di destinazione per il montaggio
- `home_href`: indirizzo del link alla home page, di default `'/'`
- `onHome(href, event)`: callback opzionale per intercettare il clic sul pulsante di ritorno (spesso usato per i reindirizzamenti PJAX)
- Valore di ritorno `[setHref, unmount]`: `setHref(next_href)` aggiorna il link del pulsante di ritorno, `unmount()` interrompe il ciclo di animazione, i laser/strati del canvas e distrugge il componente
