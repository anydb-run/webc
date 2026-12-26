# Pannello di commutazione comandi multi-sorgente

Pannello di visualizzazione per comandi composti che combinano `Tab`, `Select`, `Code` e `store`, con supporto per opzioni a discesa integrate nei titoli delle schede, aggiornamento in tempo reale dell'output dei comandi e persistenza delle preferenze locali.

## Punti chiave per l'integrazione

Ogni scheda deve fornire `renderCmd(value)`, che restituisce la stringa di comando corrispondente all'opzione corrente. In assenza di opzioni nel menu a discesa, passare una lista vuota. Le schede e il menu a discesa utilizzano ciascuno chiavi di archiviazione indipendenti. Al variare dei parametri esterni, chiamare `refresh()` per ricalcolare i comandi; allo smontaggio, chiamare `unmount()`.

## Esempio di utilizzo

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Online',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Locale',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## Parametri e valori di ritorno

- `dom`: nodo host su cui montare il componente
- `tab_li`: elenco di tuple di tab `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, dove `opt_li` è un elenco di tuple `[[value, label, meta?], ...]`
- `active_val`: chiave del valore della scheda attiva di default
- `store_key`: chiave opzionale per la persistenza della selezione della scheda
- Restituisce `[setLabels, refresh, unmount]`: funzioni per aggiornare dinamicamente i titoli delle schede, forzare l'aggiornamento del contenuto dei comandi e gestire lo smontaggio e la pulizia
