# Menu di navigazione laterale a soffitto con pannello smerigliato

Pannello di navigazione a soffitto e laterale in vetro liquido senza ombre esterne, che si contrae e si espande in modo fluido insieme alla barra di navigazione superiore tramite `var(--nav-top, 68px)`, garantendo un posizionamento coordinato e limitando l’altezza dell’area visibile. Include una linea di separazione per i titoli, rientri multilivello (`.L3`) e una barra indicatrice blu a sinistra per lo stato corrente; supporta il rendering dinamico CSR e l’idratazione progressiva SSG.

## Punti chiave per l'integrazione

Passare una lista `[label, href, active, level]` è sufficiente per preservare il comportamento nativo dei link. Per la navigazione interna, passare `onPick(href, index, label)`; l'elemento selezionato verrà aggiornato prima. I menu statici esistenti possono essere collegati direttamente tramite `menuHydrate`. Al momento della disinstallazione, chiamare la relativa funzione di pulizia.

## Esempio di utilizzo

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Documentazione', [
  ['Guida rapida', '#start', true],
  ['Struttura del catalogo', '#tree', false, 3]
])

// DOM renderizzato staticamente con idratazione progressiva
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametri ed esportazioni

- `Menu(dom, onPick = null, cls = '')` monta la barra laterale e restituisce `{ root, init, setActive, unmount }`. `cls` viene aggiunto ai nomi delle classi del nodo radice.
- `init(title, item_li)` aggiorna in modo sincrono il titolo e la lista di link. Ogni elemento è `[label, href, active?, level?]`; se `level` è maggiore di 2, vengono utilizzate classi di rientro come `.L3`; in caso di omissione, l'elemento viene trattato come di primo livello. Se il titolo è una stringa vuota, la barra del titolo viene nascosta.
- `setActive(indexOrHref)` aggiorna l'elemento corrente in base all'indice (partendo da zero) o all'indirizzo del link e scorre fino a renderlo visibile.
- Dopo aver passato `onPick(href, index, label)`, prima del clic sul link vengono aggiornati l'elemento corrente e bloccato il reindirizzamento nativo, quindi viene richiamato il callback; al termine di quest'ultimo, l'applicazione decide se effettuare la navigazione.
- Esportazione nominata `menuHydrate(root, onPick = null)`: prende direttamente il controllo del nodo `.Menu` pre-renderizzato e restituisce `[setActive, unmount]`. Se al nodo manca `.MenuList`, restituisce funzioni no-op.
