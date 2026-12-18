# Co-phàirt sùbhadh tabaichean (a' toirt taic do chòrnan adamh rèidh agus seasmhachd)

Co-phàirt bhàr-leubail ioma-àrd-ùrlair, a' toirt taic do sgioblachd seòlaidh a-mhàin, lànraigh leubail shònraichte, agus sealladh tabaichean le oinneachan a-staigh gun bheàrn a' gabhail a-steach pannalan le susbaint.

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
- `item_li`: eagar stèidhichte leubail `[[val, label, renderPanel?, labelRender?], ...]`, tha `label` daonnan na shreath, agus thathar a' cleachdadh `labelRender(btn)` gus susbaint shònraichte a cheangal a-staigh a' phutain.
- `active_val`: luach an roghainn a tha air a taghadh mar bhun-bheachd
- `onChange(val)`：call-back nuair a dh’atharraicheas an roghainn taghte
- `store_key`：roghainneil ainm iuchair airson stòradh maireannach `localStorage`
- A' tilleadh `[setVal, setLabels, unmount]`: gnìomh sgioblachd ghnìomhach, gnìomh `setLabels([label, ...])` airson teacsa nan leubail ùrachadh a rèir an àite, agus gnìomh glanaidh.
