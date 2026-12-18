# Panel newid cyfarwyddiadau o sawl ffynhonnell

Panel arddangos cyfarwyddiadau cymhleth sy'n cyfuno `Tab`, `Select`, `Code` a `store`, sy'n gefnogi dewisiadau disgyn wedi'u hwynebu o fewn teitlau tabiau, allbwn cyfarwyddiadau'n gysylltiedig mewn amser real, a pharhad dewisiadau lleol.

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
