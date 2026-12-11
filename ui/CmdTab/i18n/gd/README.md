# Pannal gluasaid òrdughan ioma-stòrais

Pannal taisbeanaidh òrdughan co-dhèanta a tha a' cothlamadh `Tab`, `Select`, `Code` agus `store`; tha e a' toirt taic do roghainnean fosgailte a chur a-steach do thiotalan nan tabaichean, co-òrdanachadh fìor-ùine le toradh nan òrdughan, agus mairsinn roghainnean ionadail.

## Eisimpleir cleachdaidh

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    ['online', 'Air-loidhne', ['cdn.jsdelivr.net'], (h) => 'import ... ' + h, 'js', 'cdn_key'],
    ['local', 'Ionadail', ['bun', 'npx'], (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box', 'sh', 'pm_key']
  ],
  'online',
  'tab_key'
)
```

## Paramadairean agus luachan tilleadh

- `dom`：am nod-host airson ceangal a dhèanamh
- `tab_li`：liosta t-uplaichean tabaichean `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`
- `active_val`：an iuchair-luach airson a' chiad thaba a ghnìomhachadh
- `store_key`：iuchair roghnach airson mairsinn taghadh nan tabaichean
- Tilleadh `[setLabels, refresh, unmount]`：tiotalan nan tabaichean ùrachadh gu dinimigeach, susbaint nan òrdughan ùrachadh gu làidir, agus gnìomh-glantadh airson an structar a thoirt air falbh
