# Mitme allika käskude lülituspaneel

Kombineerib `Tab`, `Select`, `Code` ja `store` komposiitkäskude kuvamise paneeliks, mis toetab rippmenüüde sisseehitamist vahekaartide pealkirjadesse, käskude väljundi reaalajas seotud uuendamist ning kohalike eelistuste püsivat salvestamist.

## Kasutusnäide

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    ['online', 'Veebis', ['cdn.jsdelivr.net'], (h) => 'import ... ' + h, 'js', 'cdn_key'],
    ['local', 'Kohalik', ['bun', 'npx'], (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box', 'sh', 'pm_key']
  ],
  'online',
  'tab_key'
)
```

## Parameetrid ja tagastusväärtused

- `dom`: kinnitamiseks kasutatav perenoodi element
- `tab_li`: vahekaartide korraliste paaride loend `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`
- `active_val`: vaikimisi aktiveeritava vahekaardi võtmeväärtus
- `store_key`: valikuline võti vahekaardi valiku püsivaks salvestamiseks
- Tagastab `[setLabels, refresh, unmount]`: vahekaartide pealkirju dünaamiliselt uuendav, käskude sisu sunniviisiliselt värskendav ning puhastust teostav funktsioon
