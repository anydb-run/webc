# Componente per il passaggio tra schede (con supporto per angoli concavi senza cuciture e persistenza)

Componente di barra di schede multipiattaforma che supporta il cambio di navigazione puro, le schede dinamiche funzionali e una vista a schede con angoli concavi senza cuciture e pannelli di contenuto.

## Esempio di utilizzo

```js
const [setVal, setLabels, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## Parametri e valori restituiti

- `dom`: nodo host su cui eseguire il mount
- `item_li`: array di configurazione delle schede `[[val, label, renderPanel?], ...]`, dove `label` può essere una stringa o una funzione
- `active_val`: valore dell'elemento selezionato per impostazione predefinita
- `onChange(val)`: callback chiamata quando cambia l'elemento selezionato
- `store_key`: nome opzionale della chiave di persistenza in `localStorage`
- Restituisce `[setVal, setLabels, unmount]`: funzione di commutazione attiva, funzione di aggiornamento in-place del testo delle etichette e funzione di pulizia
