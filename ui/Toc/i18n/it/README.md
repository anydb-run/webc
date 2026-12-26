# Navigazione tramite indice dell'articolo

Componente a indice fluttuante laterale basato sulla combinazione di `Menu` e `scrollSpy`, in grado di scansionare automaticamente i titoli con `id` dal contenitore dell'articolo, sincronizzare l'evidenziazione durante lo scorrimento e idratare direttamente l'indice statico in SSG.

## Punti essenziali per l'integrazione

Per prima cosa monta il contenuto, quindi passa il risultato di `spyScan(article)` all'indice. Dopo aver cambiato articolo, chiama `init(title, src)`: il componente sostituisce il vecchio listener di scorrimento. Se usi un contenitore di scorrimento personalizzato, passa lo stesso contenitore all'indice. Alla disinstallazione, chiama `unmount()`.

## Esempio di utilizzo

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Rendering automatico tramite scansione in CSR
const [init, unmount] = Toc(aside)
init('Indice', spyScan(article_el))

// Idratazione statica in SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametri ed esportazioni

- `Toc(dom, scroll_view = window, offset = 110)` restituisce `[init, unmount]`.
- `init(title, src)` aggiorna in modo sincrono il titolo e l'indice. `src` è un array `[[id, label, level, el?], ...]`, coerente con l'output di `spyScan`.
- L'esportazione nominata `tocHydrate(root, scroll_view = window, offset = 110)` gestisce i nodi `.Menu.Toc` renderizzati staticamente, vi associa l'evidenziazione tramite scorrimento e restituisce la funzione di dismontaggio.
