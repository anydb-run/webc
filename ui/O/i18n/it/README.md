# Sottotitolo sezione con anello blu

Titolo di sezione leggero con marcatore ad anello vuoto blu `#0071e3`, che supporta il montaggio di uno slot per controlli aggiuntivi sul lato destro.

## Punti chiave per l'integrazione

È sufficiente passare `O(dom, title)` per generare il titolo della sezione. Se è necessario posizionare un pulsante di azione sul lato destro, fornire `rightRender(extra)` e restituire la funzione di disassociazione degli eventi, che il componente del titolo utilizzerà per la pulizia. `setTitle(text)` mantiene il contenuto destro durante l'aggiornamento del titolo.

## Esempio di utilizzo

```js
const [setTitle, unmount] = O(section_el, 'Documentazione del componente')
```

## Parametri e valori di ritorno

- `dom`：nodo host di montaggio
- `title`：testo del titolo
- `rightRender(extra)`：funzione opzionale di rendering dello slot destro, può restituire una funzione di pulizia
- Restituisce `[setTitle, unmount]`：funzione di aggiornamento del titolo e funzione di pulizia per la disinstallazione
