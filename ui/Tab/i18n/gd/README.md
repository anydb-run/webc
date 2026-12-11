# Co-phàirt sùbhadh tabaichean (a' toirt taic do chòrnan adamh rèidh agus seasmhachd)

Co-phàirt bàr tabaichean ioma-àrd-ùrlair, a' toirt taic do shùbadh seòlaidh glan, tabaichean dinimigeach stèidhichte air gnìomhan, agus sealladh tabaichean còrnan adamh rèidh le pannalan susbaint.

## Eisimpleir cleachdaidh

```js
const [setVal, setLabels, unmount] = Tab(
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
- `[setVal, setLabels, unmount]` a thoirt air ais: gnìomh gluasad gnìomhach, gnìomh ùrachadh teacsa nan leubail air an àite, agus gnìomh glanadh
