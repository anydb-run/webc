# Panel newid cyfarwyddiadau o sawl ffynhonnell

Panel arddangos cyfarwyddiadau cymhleth sy'n cyfuno `Tab`, `Select`, `Code` a `store`, sy'n gefnogi dewisiadau disgyn wedi'u hwynebu o fewn teitlau tabiau, allbwn cyfarwyddiadau'n gysylltiedig mewn amser real, a pharhad dewisiadau lleol.

## Pwyntiau allweddol cysylltu

Dylai pob tab ddarparu `renderCmd(value)`, sy'n dychwelyd y tairnoriad gorchymyn sy'n cyfateb i'r opsiwn cyfredol. Os nad oes opsiynau rhestr disgynnol, pasioch restr wag. Dylai pob tab a phob blwch rhestr disgynnol ddefnyddio allweddi storio annibynnol. Pan fydd paramedrau allanol yn newid, galwch `refresh()` i ailgyfrifo'r gorchmynion; wrth ddadgosod, galwch `unmount()`.

## Enghraifft defnydd

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Ar-lein',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Lleol',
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

## Paramedrau a gwerthoedd dychwelyd

- `dom`：nod y gwesteiwr i'w gysylltu
- `tab_li`: rhestr o duplau tab `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, lle mae `opt_li` yn rhestr o duplau `[[value, label, meta?], ...]`
- `active_val`：allwedd y tab sy'n cael ei chynnal yn ddiofyn
- `store_key`：enw allwedd parhad dewis tab yn dewisol
- Dychwelir `[setLabels, refresh, unmount]`：ffwythiannau i ddiweddaru teitlau tabiau'n ddeinamig, i orfodi ail-llwytho cynnwys y cyfarwyddiadau ac i glirio wrth dynnu'n ôl
