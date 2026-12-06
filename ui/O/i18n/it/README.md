# Sottotitolo sezione con anello blu

Titolo di sezione leggero con marcatore ad anello vuoto blu `#0071e3`, che supporta il montaggio di uno slot per controlli aggiuntivi sul lato destro.

## Esempio di utilizzo

```js
const [setTitle, unmount] = O(section_el, 'Documentazione del componente')
```

## Parametri e valori di ritorno

- `dom`：nodo host di montaggio
- `title`：testo del titolo
- `rightRender(extra)`：funzione opzionale di rendering dello slot destro, può restituire una funzione di pulizia
- Restituisce `[setTitle, unmount]`：funzione di aggiornamento del titolo e funzione di pulizia per la disinstallazione
