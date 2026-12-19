# Pannal gluasaid òrdughan ioma-stòrais

Pannal taisbeanaidh òrdughan co-dhèanta a tha a' cothlamadh `Tab`, `Select`, `Code` agus `store`; tha e a' toirt taic do roghainnean fosgailte a chur a-steach do thiotalan nan tabaichean, co-òrdanachadh fìor-ùine le toradh nan òrdughan, agus mairsinn roghainnean ionadail.

## Prìomh phuingean co-cheangail

Feumaidh gach tab `renderCmd(value)` a thoirt seachad, a thilleas sreang na h-òrduigh a tha a' freagairt ris an roghainn làithreach. Nuair nach eil roghainnean slaide sìos ann, thairg an liosta fhalamh. Bidh na tabs agus na boghaichean slaide sìos a' cleachdadh eileagaran stòraidh onarach. Gairm `refresh()` nuair a bhios na paramadairean a-muigh ag atharrachadh gus na h-òrdughan ath-àireamh, agus gairm `unmount()` nuair a bhios a' toirt air falbh.

## Eisimpleir cleachdaidh

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'air-loidhne',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'ionadail',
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

## Paramadairean agus luachan tilleadh

- `dom`：am nod-host airson ceangal a dhèanamh
- `tab_li`: liosta de thuplethan tab `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, far a bheil `opt_li` na liosta de thuplethan `[[value, label, meta?], ...]`
- `active_val`：an iuchair-luach airson a' chiad thaba a ghnìomhachadh
- `store_key`：iuchair roghnach airson mairsinn taghadh nan tabaichean
- Tilleadh `[setLabels, refresh, unmount]`：tiotalan nan tabaichean ùrachadh gu dinimigeach, susbaint nan òrdughan ùrachadh gu làidir, agus gnìomh-glantadh airson an structar a thoirt air falbh
