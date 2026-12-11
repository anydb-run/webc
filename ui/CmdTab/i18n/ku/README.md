# Panela guhertina fermanan ji çavkaniyên cuda

Panela nîşandana fermanên pêkhatî ya ku `Tab`, `Select`, `Code` û `store` bi hev ve digire; piştgirî dide vebijartinên rûniştî yên di sernavên taban de, hevahengkirina dema rastîn a derketina fermanan û parastina heyamî ya tercîhên herêmî.

## Mînakên bikaranînê

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    ['online', 'Serhêl', ['cdn.jsdelivr.net'], (h) => 'import ... ' + h, 'js', 'cdn_key'],
    ['local', 'Herêmî', ['bun', 'npx'], (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box', 'sh', 'pm_key']
  ],
  'online',
  'tab_key'
)
```

## Parametre û nirxên vegerandî

- `dom`: girêdana girêka mêvandar
- `tab_li`: lîsteya tuple-yên taban `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`
- `active_val`: nirxê taba ku bi xweber tê çalak kirin
- `store_key`: navê mifteya vebijarkî ji bo parastina heyamî ya hilbijartina taban
- `[setLabels, refresh, unmount]` vedigerîne: nûkirina dinîmîk a sernavên taban, nûvekirina zorî ya naveroka fermanan û fonksiyona paqijkirina dema rakirinê
