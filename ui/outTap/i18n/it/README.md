# Ascolto dei clic esterni a un elemento

Ascolta gli eventi di clic sulla pagina e attiva la callback quando il clic non avviene all'interno del nodo radice specificato. Utile per nascondere overlay e menu a tendina.

## Esempio di utilizzo

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parametri e valori di ritorno

- `root`: nodo contenitore di riferimento; i clic interni non attiveranno la callback
- `fn(event)`: funzione di callback attivata al clic su un'area esterna
- Restituisce una funzione di pulizia per rimuovere l'ascoltatore globale dei clic
