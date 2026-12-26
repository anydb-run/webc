# Componente per il passaggio tra schede (con supporto per angoli concavi senza cuciture e persistenza)

Componente di barra delle schede multipiattaforma, con supporto per il semplice passaggio di navigazione, il rendering personalizzato delle schede e una vista a schede con angoli concavi e pannelli di contenuto.

Quando è necessaria solo una barra di etichette con trattino basso, utilizzare [TabLine](https://webc.site/zh/ui/TabLine). Entrambi condividono lo stato di selezione e le operazioni da tastiera. I tasti freccia sinistra e destra permettono di scorrere ciclicamente tra le schede, mentre `Home` e `End` si spostano rispettivamente alla prima e all'ultima scheda.

## Punti chiave per l'integrazione

Ogni elemento deve fornire almeno un valore e un'etichetta. Per personalizzare il contenuto, passare `renderPanel(panel)` e `labelRender(button)`. `setVal(value)` attiva di default `onChange(value)` quando il valore cambia; per sincronizzare solo l'interfaccia, usare `setVal(value, false)`. Al momento della disinstallazione, chiamare `unmount()`.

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
- Il sesto parametro `lazy` è `false` per impostazione predefinita. Se viene passato `true`, `renderPanel` viene eseguito solo alla prima selezione di ciascun pannello; al ritorno viene conservato il contenuto già inserito. In caso di caricamento asincrono, la callback del pannello può restituire direttamente la funzione di pulizia di [lazyMount](../lazyMount/).
- Restituisce `[setVal, setLabels, unmount]`: la funzione per il passaggio attivo, la funzione `setLabels([label, ...])` per aggiornare il testo delle schede per posizione e la funzione di pulizia
