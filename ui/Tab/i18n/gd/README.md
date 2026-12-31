# Co-phàirt sùbhadh tabaichean (a' toirt taic do chòrnan adamh rèidh agus seasmhachd)

Co-phàirt bhàr-leubail ioma-àrd-ùrlair, a' toirt taic do sgioblachd seòlaidh a-mhàin, lànraigh leubail shònraichte, agus sealladh tabaichean le oinneachan a-staigh gun bheàrn a' gabhail a-steach pannalan le susbaint.

Nuair nach eil feum agad ach air bàr-leubail le fo-sgrìobhaidhean, cleachd [TabLine](https://webc.site/zh/ui/TabLine). Tha an dà chuid a' cleachdadh an aon staid taghaidh agus smachdan meur-chlàir. Gleusaich le na putanan saighde chlì is deas airson gluasad troimhe, agus `Home` is `End` airson gluasad chun a' chiad no an dèidheach eileamaid.

## Prìomh phuingean ceangail

Feumaidh gach eileamaid luach agus leubail co-dhiù. Ma tha feum agad air susbaint shònraichte, cuir a-steach `renderPanel(panel)` agus `labelRender(button)` cuideachd. Nuair a dh'atharraicheas an luach, brosnachaidh `setVal(value)` `onChange(value)` mar àbhaist; airson an eadar-aghaidh a cho-chothromachadh a-mhàin, cleachd `setVal(value, false)`. Nuair a thèid a dhì-mhùchadh, cuir an gnìomh `unmount()`.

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
- Tha an paramadair `lazy` (an sia) air a shuidheachadh gu `false` mar àbhaist. Ma chuireas tu `true` a-steach, cha tèid `renderPanel` a chur an gnìomh ach an turas a thèid gach pannal a thaghadh airson a' chiad uair; nuair a thèid thu air falbh agus air ais, cumaidh e an susbaint a chaidh a chur a-steach. Ma tha feum agad air luchdadh asioncronach, faodaidh an t-ath-fhreagairt pannail gnìomh glanaidh [lazyMount](../lazyMount/) a thoirt air ais gu dìreach.
- A' tilleadh `[setVal, setLabels, unmount]`: gnìomh sgioblachd ghnìomhach, gnìomh `setLabels([label, ...])` airson teacsa nan leubail ùrachadh a rèir an àite, agus gnìomh glanaidh.
