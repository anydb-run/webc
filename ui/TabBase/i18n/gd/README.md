# Seòladh taba le coltas a ghabhas gnàthachadh

Bidh [Tab](https://webc.site/zh/ui/Tab) agus [TabLine](https://webc.site/zh/ui/TabLine) a' co-roinn an t-siostam taghaidh agus an obrachaidh meur-chlàir seo. Faodar an cleachdadh gu dìreach nuair nach eilear ag iarraidh ach seòladh taba.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'latha'], ['week', 'seachdain']],
  'day',
  (value, keyboard) => show(value)
)
```

- Is e luach, leubail, agus `render(button, label)` roghainneil a th' anns gach nì. Faodaidh an callback render gnìomh glanaidh a thilleadh.
- Bidh na h-iuchraichean saighead clì/deas a' cuairteachadh; bidh `Home` agus `End` a' taghadh a' chiad nì agus an nì mu dheireadh. Bidh putanan leubail a' cleachdadh `.TabBtn`; nuair a thèid an taghadh, cuiridh iad `.A` ris.
- Nuair a thèid `setVal(value, false)` a thionndadh, cha tèid an ceathramh paramadair `onChange(value, keyboard)` a chur gu gnìomh. Tha an còigeamh paramadair `onSelect(value, index, previous)` airson an sealladh a-muigh a cho-shioncronachadh, agus thèid a chur gu gnìomh cuideachd aig tòiseachadh agus aig tionndadh sàmhach. 'S e -1 an clàr-innse den nì roimhe airson a' chiad ghairm.
- Cleachd `setLabels(labels)` gus na bileagan ùrachadh san àite, agus gairm `unmount()` nuair a thèid a chuir dheth.

## Paramadairean agus às-mhalairt

- Tha `TabBase(dom, item_li, active_val, onChange, onSelect)` a' tilleadh `{ nav, setVal, setLabels, unmount }`. 'S e `[value, label = '', render?]` a th' anns gach nì de `item_li`, agus faodaidh `render(button, label)` gnìomh glanaidh a thilleadh. Mura bheil `active_val` ann, thèid a' chiad nì a thaghadh.
- Thèid `onChange(value, keyboard)` a chur gu gnìomh nuair a thionndaidheas an neach-cleachdaidh, agus tha `keyboard` a' comharrachadh tionndadh tron mheur-chlàr. Thèid `onSelect(value, index, previous)` a chur gu gnìomh an dèidh tòiseachaidh, tionndaidh an neach-cleachdaidh agus tionndaidh sàmhaich; 's e -1 clàr-innse an nì roimhe aig tòiseachadh.
- Bidh `setVal(value, notify = true, keyboard = false)` ag ùrachadh an luach taghte; mura bheil `notify` fìor, cha tèid `onChange` a ghairm. Bidh `setLabels(label_li)` ag ùrachadh teacsa nam bileag a rèir clàr-innse, agus bidh na nithean nach deach an toirt seachad a' fuireach mar a tha iad.
