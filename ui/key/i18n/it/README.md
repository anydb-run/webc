# Determinazione dello stato di input da tastiera e attivazione per accessibilità

Fornisce la determinazione degli elementi di input modificabili e il binding per l'attivazione tramite Enter / Space, utilizzabile per pulsanti personalizzati e scorciatoie globali.

## Punti chiave per l'integrazione

Per integrare l'attivazione da tastiera in un controllo personalizzato, utilizzare `onKeyTap(el, fn)` per associare i tasti Invio e Spazio; al momento della rimozione, eseguire la funzione di disassociazione restituita. I pulsanti nativi dispongono già di un comportamento di attivazione tramite tastiera. Per le scorciatoie di pagina, si può prima escludere l'input di testo tramite `isEditable(event.target)`.

## Esempio di utilizzo

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Interfacce esportate

- `isEditable(el)`: determina se un nodo è un `INPUT`, `TEXTAREA`, `SELECT` o un'area modificabile
- `onKeyTap(el, fn)`: associa a un nodo di pulsante non nativo l'attivazione tramite i tasti `Enter` e `Space` e restituisce la funzione di disassociazione

## Liste, griglie e schede

- `verticalStep(event)` restituisce `-1` per il tasto freccia su e `1` per il tasto freccia giù.
- `horizontalStep(event, root?)` gestisce i tasti freccia sinistra e destra in base alla direzione di lettura. Per impostazione predefinita utilizza la direzione del documento; se viene passato un contenitore, la direzione viene determinata in base all'effettivo layout del contenitore.
- Le due funzioni bloccano solo il comportamento predefinito dei tasti freccia corrispondenti. Per tutti gli altri tasti, i tasti premuti durante la composizione con l'IMM e gli eventi già gestiti, restituiscono `0`.
- `cycleIndex(index, delta, size)` cicla tra gli estremi della lista con un passo di `1` o `-1`. Se non è selezionato alcun elemento, parte dal primo o dall'ultimo; per una lista vuota restituisce `-1`.
