# Stjórnborð fyrir skiptingu milli margra skipanakeldna

Samsett skipanasýnborð sem sameinar `Tab`, `Select`, `Code` og `store`, styður fellival innbyrjuð í flipatitla, rauntíms tengingu við skipanaúttak og varanlega geymslu staðbundinna stillinga.

## Lykilatriði við innleiðingu

Á hverjum flipi þarf að útvega `renderCmd(value)` sem skilar skipunarstrengnum sem samsvarar núverandi vali. Ef engin val í fellival eru til staðar skal senda inn tóm lista. Flipinn og fellivalið nota hvort sínum eigin geymslulykil. Þegar ytri stikar breytast skal kalla `refresh()` til að endurreikna skipanirnar, og við afritun skal kalla `unmount()`.

## Dæmi um notkun

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Á netinu'
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Lök'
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

## Stuðlar og afturköll

- `dom`：Festingarnóttan sem innihaldseiningin er fest við
- `tab_li`：Listi yfir flipitöflur `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, þar sem `opt_li` er `[[value, label, meta?], ...]` töflulisti
- `active_val`：Gildi lykkilsins fyrir sjálfgefna virka flipann
- `store_key`：Valfrjált lykilnafn fyrir varanlega geymslu velds flippa
- Afturköll `[setLabels, refresh, unmount]`：Föll til að uppfæra flipatitla dynamískt, þvinga endurnýjun skipunarefnis og hreinsa og fjarlægja uppsetningu
