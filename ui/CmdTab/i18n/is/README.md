# Stjórnborð fyrir skiptingu milli margra skipanakeldna

Samsett skipanasýnborð sem sameinar `Tab`, `Select`, `Code` og `store`, styður fellival innbyrjuð í flipatitla, rauntíms tengingu við skipanaúttak og varanlega geymslu staðbundinna stillinga.

## Dæmi um notkun

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    ['online', 'Á netinu', ['cdn.jsdelivr.net'], (h) => 'import ... ' + h, 'js', 'cdn_key'],
    ['local', 'Staðbundið', ['bun', 'npx'], (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box', 'sh', 'pm_key']
  ],
  'online',
  'tab_key'
)
```

## Stuðlar og afturköll

- `dom`：Festingarnóttan sem innihaldseiningin er fest við
- `tab_li`：Listi yfir flipa-túplur `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`
- `active_val`：Gildi lykkilsins fyrir sjálfgefna virka flipann
- `store_key`：Valfrjált lykilnafn fyrir varanlega geymslu velds flippa
- Afturköll `[setLabels, refresh, unmount]`：Föll til að uppfæra flipatitla dynamískt, þvinga endurnýjun skipunarefnis og hreinsa og fjarlægja uppsetningu
