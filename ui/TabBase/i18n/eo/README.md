# Navigado per etikedoj kun personecigebla ŝajno

[Tab](https://webc.site/zh/ui/Tab) kaj [TabLine](https://webc.site/zh/ui/TabLine) kundividas ĉi tiun elektostaton kaj klavaran funkciadon. Kiam vi bezonas nur etikedan navigadon, vi povas uzi ĝin rekte.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Tago'], ['week', 'Semajno']],
  'day',
  (value, keyboard) => show(value)
)
```

- Ĉiu ero enhavas sinsekve valoron, etikedon kaj laŭbezanan `render(button, label)`. La ripaga funkcio povas redoni purigan funkcion.
- Maldekstra kaj dekstra sagoŝlosiloj cikle ŝanĝas la elekton, dum `Home` kaj `End` elektas la unuan kaj la lastan. Etikedaj butonoj uzas `.TabBtn`, kaj elektinte oni aldonas `.A`.
- Kiam `setVal(value, false)` ŝanĝas, ĝi ne ekfunkciigas la kvaran parametron `onChange(value, keyboard)`. La kvina parametro `onSelect(value, index, previous)` servas por sinkronigi la eksteran vidon, kaj ĝi ankaŭ plenumiĝas dum pravalorigo kaj silenta ŝanĝo. Ĉe la unua voko la indekso de la antaŭa ero estas -1.
- Uzu `setLabels(labels)` por loke ĝisdatigi la etikedojn, kaj dum malŝarĝo voku `unmount()`.

## Parametroj kaj eksportaĵoj

- `TabBase(dom, item_li, active_val, onChange, onSelect)` redonas `{ nav, setVal, setLabels, unmount }`. Ĉiu ero de `item_li` estas `[value, label = '', render?]`, kaj `render(button, label)` povas redoni purigan funkcion. Se `active_val` ne ekzistas, la unua ero elektiĝas.
- `onChange(value, keyboard)` ekfunkciigas kiam uzanto ŝanĝas, kaj `keyboard` indikas ŝanĝon per klavaro. `onSelect(value, index, previous)` ekfunkciigas post pravalorigo, uzanta ŝanĝo kaj silenta ŝanĝo; dum pravalorigo, la indekso de la antaŭa ero estas -1.
- `setVal(value, notify = true, keyboard = false)` ĝisdatigas la elektitan valoron, kaj se `notify` estas malvera, `onChange` ne vokiĝas. `setLabels(label_li)` ĝisdatigas la etikedan tekston laŭ indekso, dum ne donitaj eroj restas kiel ili estas.
