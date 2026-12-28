# Contenitore leggero per barre di scorrimento virtuali sovrapposte

Nasconde le barre di scorrimento native e disegna cursori flottanti e trascinabili su entrambi gli assi.

## Punti chiave per l'integrazione

Prima assegna all'host un'altezza o una larghezza scorrevole, quindi aggancia il contenuto figlio a `inner` restituito. Dopo l'inserimento o la rimozione asincrona di contenuti, o quando questi passano da nascosti a visibili, chiama `sync()` per aggiornare la barra di scorrimento. Durante la disinstallazione, pulisci prima il contenuto figlio e poi chiama `unmount()`.

## Esempio di utilizzo

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametri e valori di ritorno

- nodo host con altezza o larghezza definita a livello esterno
- `axis`: direzione dello scorrimento, `'v'` (verticale) o `'h'` (orizzontale)
- `cls` indica una classe di stile aggiuntiva. Per elenchi verticali con altezza variabile, come i menu a tendina, è possibile utilizzare `Scroll(container, 'v', 'Fit')` e impostare `max-height` sul nodo radice del componente di scorrimento `.Scroll.V.Fit`. Quando il contenuto è ridotto, l'altezza si contrae di conseguenza; se supera il limite massimo, viene automaticamente riservato spazio per la barra di scorrimento.
- Restituisce `[inner, sync, unmount]`: contenitore del contenuto, funzione di ricalcolo delle dimensioni e funzione di distruzione.
- Per ascoltare lo scorrimento, posizionare o resettare, utilizza l'esportazione nominata `scrollView(inner)` per ottenere il nodo di scorrimento effettivo.
