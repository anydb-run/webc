# Paneel vir om te skakel tussen kommandos van verskeie bronne

'n Samestel-kommandopaneel wat `Tab`, `Select`, `Code` en `store` kombineer, met ondersteuning vir ingeboude vervolgkeuelyste in oortjie-koppe, werkstyd-koppel van kommandoutset en volhouding van plaaslike voorkeure.

## Gebruiksvoorbeeld

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    ['online', 'Aanlyn', ['cdn.jsdelivr.net'], (h) => 'import ... ' + h, 'js', 'cdn_key'],
    ['local', 'Plaaslik', ['bun', 'npx'], (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box', 'sh', 'pm_key']
  ],
  'online',
  'tab_key'
)
```

## Parameters en terugkeerwaardes

- `dom`: Die gasheerknooppunt waar die paneel geheg word
- `tab_li`: 'n Lys van oortjie-tuple-eenhede `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`
- `active_val`: Die sleutelwaarde van die oortjie wat as versteking geaktiveer word
- `store_key`: Opsionele sleutelnaam vir die volhouding van die geselekteerde oortjie
- Gee `[setLabels, refresh, unmount]` terug: funksies om oortjie-koppe dinamies by te werk, die kommando-inhoud met geweld te ververs, en die ontkoppel-opskuiffunksie
