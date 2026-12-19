# Componente leggero per bolle di suggerimento fluttuanti in stile vetro

Il tooltip può essere posizionato sopra, sotto, a sinistra o a destra dell'elemento che lo attiva. Viene visualizzato al passaggio del mouse o quando l'elemento riceve il focus da tastiera; per nasconderlo è sufficiente spostare il mouse. Per mantenere il tooltip visibile o interagire con il suo contenuto, chiamare `setOpen(true)`; una volta terminato, chiamare `setOpen(false)` per rilasciare il vincolo.

## Punti chiave per l'integrazione

Sono necessarie due funzioni di rendering, per creare rispettivamente l'area di attivazione e il contenuto del tooltip. Entrambe possono restituire una funzione di cleanup. Per il controllo manuale, usare `setOpen(true, cls)` per aprire e applicare gli stili di stato, `setOpen(false)` per chiudere e `unmount()` per rilasciare entrambe le aree.

## Esempio di utilizzo

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parametri e valori di ritorno

- `dom`: nodo host in cui montare il componente
- `triggerRender(trig)`: monta il contenuto dell'area di attivazione e può restituire una funzione di pulizia
- `popRender(tip)`: monta il contenuto della bolla e può restituire una funzione di pulizia
- `pos`: direzione di comparsa. Supporta `'top'`, `'bottom'`, `'left'` e `'right'`; il valore predefinito è `'top'`. Quando si utilizzano `'start'` o `'end'`, il tooltip cambia lato automaticamente in base alla direzione di scrittura della pagina.
- `cls`: classe aggiuntiva da applicare al nodo radice
- Restituisce `[setOpen, unmount]`: `setOpen(open, extra_cls)` serve per attivare/disattivare in modo controllato e applicare classi di stato aggiuntive (ad esempio `'Done'`); `unmount()` serve per la rimozione e la pulizia
