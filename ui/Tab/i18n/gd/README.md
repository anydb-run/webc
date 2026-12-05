# Eileamaid eadar-ghluasaid tabaichean (a’ toirt taic do phannalan roghnach agus stòradh maireannach ionadail)

Eileamaid bàr-tabachdan ioma-àrd-ùrlair, a’ toirt taic do thionndaidhean eadar tabaichean seòlaidh a-mhàin agus sealladh tabaichean le pannalan susbaint.

## Eisimpleir cleachdaidh

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## Paramadairean agus luachan tilleadh

- `dom`: nòd-aoigheachd airson a’ chomharrachadh
- `item_li`：array suidheachaidh nan leubail `[[val, label, renderPanel?], ...]`, far a bheil `label` a’ gabhail a-steach sreath no gnìomh
- `active_val`: luach an roghainn a tha air a taghadh mar bhun-bheachd
- `onChange(val)`：call-back nuair a dh’atharraicheas an roghainn taghte
- `store_key`：roghainneil ainm iuchair airson stòradh maireannach `localStorage`
- `[setVal, unmount]` a thilleadh: gnìomh tionndaidh gnìomhach agus gnìomh glanaidh
