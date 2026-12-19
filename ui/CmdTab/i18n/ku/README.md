# Panela guhertina fermanan ji çavkaniyên cuda

Panela nîşandana fermanên pêkhatî ya ku `Tab`, `Select`, `Code` û `store` bi hev ve digire; piştgirî dide vebijartinên rûniştî yên di sernavên taban de, hevahengkirina dema rastîn a derketina fermanan û parastina heyamî ya tercîhên herêmî.

## Xalên girêdanê

Her tabekê divê `renderCmd(value)` peyda bike, ku rêzika fermanê ya li gorî vebijarka heyî vedigere. Dema vebijarkên dropdown tune bin, lîsteyeke vala bişîne. Tab û dropdown her yek mifteyên depokirinê yên serbixwe bikar tîne. Piştî guhertina parametreyên derveyî `refresh()` bixwîne da ku ferman ji nû hesab bike; dema rakirinê jî `unmount()` bixwîne.

## Mînakên bikaranînê

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Bi girêdayî',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Herêmî',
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

## Parametre û nirxên vegerandî

- `dom`: girêdana girêka mêvandar
- `tab_li`: lîsteya tîpelên peçan `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, ku `opt_li` lîsteya tîpelên `[[value, label, meta?], ...]` e
- `active_val`: nirxê taba ku bi xweber tê çalak kirin
- `store_key`: navê mifteya vebijarkî ji bo parastina heyamî ya hilbijartina taban
- `[setLabels, refresh, unmount]` vedigerîne: nûkirina dinîmîk a sernavên taban, nûvekirina zorî ya naveroka fermanan û fonksiyona paqijkirina dema rakirinê
