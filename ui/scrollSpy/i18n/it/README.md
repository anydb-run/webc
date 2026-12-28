# Tracciamento e evidenziazione degli ancoraggi di scorrimento

Un listener di scorrimento leggero in puro JS che calcola in tempo reale l'indice del titolo attualmente visibile nel viewport o in un contenitore a scorrimento, attivando l'evidenziazione automatica nell'indice laterale; fornisce inoltre lo strumento di scansione automatica dei titoli `spyScan`.

## Punti chiave per l'integrazione

Passare i nodi del titolo disposti in ordine di lettura e `onActive(index, el)`. Al binding, sincronizza immediatamente l'elemento corrente; successivamente, il callback viene eseguito solo quando l'elemento attivo cambia. Dopo la ricostruzione del corpo, rimuovere prima i vecchi listener e poi ricollegare con la nuova lista di titoli.

## Esempio di utilizzo

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parametri ed esportazioni

- Esportazione predefinita di `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` è fissato come un array di elementi, ascolta l'evento di scorrimento di `scroll_view` e, quando cambia l'indice dell'elemento corrispondente, richiama `onActive(idx, el)`. Restituisce la funzione di pulizia `unmount()`.
- Esportazione nominata `spyScan(container, sel = 'h2[id], h3[id]')`: scansiona gli elementi titolo con attributo `id` all'interno del contenitore e restituisce `[[id, text, level, el], ...]`
