# Contenitore leggero per barre di scorrimento virtuali sovrapposte su entrambi i lati

Nascondere le barre di scorrimento native e disegnare cursori flottanti e trascinabili su entrambi gli assi, con compatibilità per `scroll-view` su Web e Lynx.

## Esempio di utilizzo

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametri e valori di ritorno

- nodo host con altezza o larghezza definita a livello esterno
- `axis`: direzione dello scorrimento, `'v'` (verticale) o `'h'` (orizzontale)
- Aggiunge un nome di classe di stile
- Restituisce `[inner, unmount, sync]`: contenitore del contenuto, funzione di distruzione e funzione di ricalcolo delle dimensioni
