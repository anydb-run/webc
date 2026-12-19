# NavMenu Menù di navigazione superiore responsive

Su desktop, i collegamenti di navigazione a capsula in vetro indipendenti vengono visualizzati in orizzontale (riutilizzando `.BtnP` di `Btn`, con la stessa altezza e consistenza di `.BtnC` a destra; l'elemento corrente `.A` è identificato da un'ombra concava). Quando la larghezza della viewport è `<= 700px`, si comprimono automaticamente in un pulsante hamburger circolare; al primo clic viene caricato on-demand la navigazione a cassetto laterale `ui/Side`, con supporto anche per un elenco di collegamenti HTML `<a>` in rendering statico con idratazione progressiva.

## Punti chiave per l'integrazione

Chiamare `NavMenu(dom, pop_dom?, onPick?)` per il montaggio; restituisce `[init, setActive, unmount]`. Usare `init(items, active?)` per impostare simultaneamente i collegamenti e la pagina corrente; ogni elemento richiede solo `[label, href]`. La pagina corrente può essere specificata tramite URL del collegamento o indice a partire da 0; se omesso, si mantiene la selezione precedente. Per cambiare solo la pagina corrente, usare `setActive(key)`.

La navigazione desktop e il cassetto mobile condividono l'opzione `onPick(href, index, label)`, che non richiede un valore di ritorno. Se viene fornito un callback, l'applicazione gestisce il reindirizzamento. Per la navigazione statica, chiamare `navMenuHydrate` per associare i collegamenti esistenti; al momento dello smontaggio, chiamare la funzione di pulizia restituita.

## Utilizzo

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Rendering lato client
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Home', '/zh/'],
  ['Documentazione', '/zh/doc/dev'],
  ['Componenti', '/zh/ui/']
], '/zh/')

// Idratazione progressiva per HTML statico SSG (conserva i tag <a> per il rendering diretto SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Caratteristiche

- Su desktop `.NavList > .NavLink.BtnP` e nel cassetto mobile `.NavDrawer > .NavLink` condividono lo stesso stato.
- Su desktop lo stile dei collegamenti deriva interamente da `.BtnP`, senza cornici aggiuntive; il margine sinistro è allineato al contenuto della pagina `.PageW`, senza necessità di compensazione tramite margini negativi.
- Supporta sia il rendering diretto pre-renderizzato con SSG sia il rendering lato client Web

## Parametri ed esportazioni

- L'esportazione predefinita è `NavMenu(dom, pop_dom = null, onPick = null)`, che restituisce `[init, setActive, unmount]`. `pop_dom` è il contenitore per il montaggio del cassetto mobile; se omesso, si utilizza il nodo radice del menu.
- `init(items, active = ultima selezione)` imposta l'elenco dei collegamenti e l'elemento corrente. Ogni elemento è `[label, href]`; `active` può essere l'URL del collegamento o un indice a partire da zero.
- `setActive(indexOrHref)` aggiorna l'elemento corrente e richiude il cassetto mobile. `onPick(href, index, label)` viene attivato al clic su desktop o nel cassetto; prima del trigger, la pagina corrente è già stata aggiornata e il reindirizzamento nativo è stato bloccato.
- L'esportazione nominata `navMenuHydrate(root, pop_dom = $root(), onPick = null)` gestisce un `.NavMenu` pre-renderizzato; `pop_dom` è per default il nodo radice della pagina e restituisce una funzione di smontaggio. Se mancano il pulsante o l'elenco, restituisce una funzione no-op.
