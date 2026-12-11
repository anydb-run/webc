# Componente leggero per bolle di suggerimento fluttuanti in stile vetro

Monta bolle di suggerimento fluttuanti nelle quattro direzioni (sopra, sotto, sinistra, destra) attorno all'elemento di attivazione; queste appaiono in modo fluido al passaggio del mouse, al focus o tramite attivazione controllata.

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
- `pos`: direzione di comparsa; supporta `'top'`, `'bottom'`, `'left'`, `'right'`. Il valore predefinito è `'top'`
- `cls`: classe aggiuntiva da applicare al nodo radice
- Restituisce `[setOpen, unmount]`: `setOpen(open, extra_cls)` serve per attivare/disattivare in modo controllato e applicare classi di stato aggiuntive (ad esempio `'Done'`); `unmount()` serve per la rimozione e la pulizia
