# Liosta le prìomhachas agus clàr-obrach

Tha e air a shealltainn a rèir prìomhachais, bhon as àirde chun an as ìsle; airson prìomhachas co-ionann, cumar an t-sreath thùsail. Tha e freagarrach airson cunntas làithreach no fiosrachadh-conaltraidh prìomhach a chur san chiad loidhne. Cha tèid am liosta thùsail atharrachadh.

```js
const unmount = ManageList(
  dom,
  [['Mira', 2], ['Kai', 1]],
  ([, state]) => state,
  ([name], { row, menu }) => {
    const label = $span(),
      init = menu([[() => select(name)]])
    $txt(label, name)
    $add(row, label)
    init(name, ['Tagh'])
  }
)
```

`render(item, { row, tools, menu, un_li })` a’ ruith aon uair airson gach nì de dhàta. Cuir am prìomh-chuid ri `row`, agus an dealbh-phròifil no putanan a bharrachd ri `tools`. Ma tha an raon-innealan falamh, thèid a fhàgail às gu fèin-obrachail.

`menu([[pick, iconClass?], ...])` a’ cleachdadh [DropMenu](https://webc.site/zh/ui/DropMenu); às dèidh taghaidh thèid `pick(trigger)` a ghairm. Faodaidh `init(title, label_li)` a thilleas an teacsa ùrachadh san àite. Cuir foincseanan èisteachd a bharrachd agus glanadh co-phàirtean fo-sgriosach ris an `un_li`; nuair a dh’fhàgas tu an duilleag, thèid `unmount()` a ghairm.

## Paramadairean agus às-mhalairt

`ManageList(dom, item_li, priority, render)` a’ tilleadh foincsean dì-cheangail.

- `dom` ’s e an t-ùghdar ceangail, `item_li` ’s e an t-sreath thùsail de dhàta, agus `priority(item)` a’ tilleadh prìomhachas àireamhach. Thèid an dàta a shònrachadh gu seasmhach bhon as àirde chun an as ìsle, agus cha tèid an t-sreath thùsail atharrachadh.
- `render(item, context)` a’ cruthachadh susbaint airson gach nì de dhàta; tha `context` a’ gabhail a-steach `row`, `tools`, `menu` agus `un_li`. `row` ’s e nód a’ phrìomh-loidhne, `tools` ’s e nód an raoin-innealan, agus `un_li` a’ cruinneachadh foincseanan èisteachd agus glanadh co-phàirtean fo-sgriosach.
- `menu(action_li)` a’ cruthachadh clàr-obrach; tha gach nì ann an `action_li` na `[pick, iconClass?]`, agus thèil foincsean tùsachaidh DropMenu `init(title, label_li)` a thilleadh.
