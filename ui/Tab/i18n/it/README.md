# Componente per il passaggio tra schede (con supporto per angoli concavi senza cuciture e persistenza)

Componente di barra delle schede multipiattaforma, con supporto per il semplice passaggio di navigazione, il rendering personalizzato delle schede e una vista a schede con angoli concavi e pannelli di contenuto.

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
- `item_li`: array di configurazione delle schede `[[val, label, renderPanel?, labelRender?], ...]`, in cui `label` è sempre una stringa e `labelRender(btn)` serve a montare contenuti personalizzati all'interno del pulsante
- `active_val`: valore dell'elemento selezionato per impostazione predefinita
- `onChange(val)`: callback chiamata quando cambia l'elemento selezionato
- `store_key`: nome opzionale della chiave di persistenza in `localStorage`
- Restituisce `[setVal, setLabels, unmount]`: la funzione per il passaggio attivo, la funzione `setLabels([label, ...])` per aggiornare il testo delle schede per posizione e la funzione di pulizia
