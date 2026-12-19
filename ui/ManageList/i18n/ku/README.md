# Lîsteya bi pêşengî û menûya operasyonan

Li gorî pêşengiyê ji bilind ber bi nizm ve tê nîşandan; di heman pêşengiyê de rêza orîjînal tê parastin. Ji bo danîna hesabê heyî an agahiyên têkiliyê yên sereke di rêza yekem de guncaw e. Lîsteya orîjînal nayê guhertin.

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
    init(name, ['Hilbijêre'])
  }
)
```

`render(item, { row, tools, menu, un_li })` ji bo her daneyekê carekê tê xebitandin. Naveroka sereke bi `row` ve girêdin, wêneyê profîlê an bişkojên zêde bi `tools` ve girêdin. Dema beşa amûran vala be, ew xweber nayê nîşandan.

`menu([[pick, iconClass?], ...])` [DropMenu](https://webc.site/zh/ui/DropMenu) bi kar tîne; piştî hilbijartinê `pick(trigger)` tê gazîkirin. `init(title, label_li)` ya vegerandî dikare nivîsê li cihê xwe nûve bike. Dengvedanên zêde û fonksiyonên paqijkirina pêkhateyên bindest bi `un_li` re zêde bikin; dema ji rûpelê derdikevin, `unmount()` gazî bikin.

## Parametre û derxistin

`ManageList(dom, item_li, priority, render)` fonksiyoneke rakirinê vedigerîne.

- `dom` konteynira veqetandinê ye, `item_li` rêzika daneyên orîjînal e, `priority(item)` pêşengiyek hejmarî vedigerîne; daneyan li gorî pêşengiyê ji bilind ber bi nizm ve bi awayekî stabîl rêz dike, û rêzika orîjînal nayê guhertin.
- `render(item, context)` ji bo her daneyê naverê diafirîne; `context` `row`, `tools`, `menu` û `un_li` dihewîne. `row` girêka rêza sereke ye, `tools` girêka beşa amûran e, û `un_li` dengvedan û fonksiyonên paqijkirina pêkhateyên bindest berhev dike.
- `menu(action_li)` menûyeke operasyonan diafirîne; her hêmanek di `action_li` de bi şêwaza `[pick, iconClass?]` e, û fonksiyona destpêkirinê ya DropMenu, ango `init(title, label_li)`, vedigerîne.
