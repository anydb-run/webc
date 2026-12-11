# Panel for bytjing mellom kommandoar frå fleire kjelder

Eit panel som viser kombinerte kommandoar baserte på `Tab`, `Select`, `Code` og `store`. Støttar nedtrekksval i faneoverskriftar, sanntidskopling av kommandoutskrifter og varig lagring av lokale preferansar.

## Brukardøme

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    ['online', 'På nett', ['cdn.jsdelivr.net'], (h) => 'import ... ' + h, 'js', 'cdn_key'],
    ['local', 'Lokalt', ['bun', 'npx'], (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box', 'sh', 'pm_key']
  ],
  'online',
  'tab_key'
)
```

## Parametrar og returverdiar

- `dom`: Vertsnoden som panelet festast til
- `tab_li`: Ei liste med fanetuplar `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`
- `active_val`: Nøkkelen for fanen som er aktiv som standard
- `store_key`: Valfri nøkkel for varig lagring av den valde fanen
- Returnerer `[setLabels, refresh, unmount]`: Funksjonar for dynamisk oppdatering av faneoverskrifter, tvangsoppdatering av kommandoinnhald og opprydding ved avmontering
