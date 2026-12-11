# Contenitore leggero per barre di scorrimento virtuali sovrapposte

Nasconde le barre di scorrimento native e disegna cursori flottanti e trascinabili su entrambi gli assi.

## Esempio di utilizzo

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametri e valori di ritorno

- nodo host con altezza o larghezza definita a livello esterno
- `axis`: direzione dello scorrimento, `'v'` (verticale) o `'h'` (orizzontale)
- Aggiunge un nome di classe di stile
- Restituisce `[inner, sync, unmount]`: contenitore del contenuto, funzione di ricalcolo delle dimensioni e funzione di distruzione.
