# Rhestr â blaenoriaeth a menu gweithrediadau

Dangosir yn ôl blaenoriaeth o'r uchaf i'r isaf, a chadwir drefn wreiddiol elfennau â'r un blaenoriaeth. Addas i roi'r cyfrif cyfredol neu'r prif gyswllt yn y rhes gyntaf. Ni chaiff y rhestr wreiddiol ei haddasu.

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
    init(name, ['Dewis'])
  }
)
```

Caiff `render(item, { row, tools, menu, un_li })` ei weithredu unwaith ar gyfer pob elfen data. Rhowch y prif gynnwys ar `row`, a'r llun proffil neu botymau ychwanegol ar `tools`. Pan fydd yr ardal offer yn wag, caiff ei hepgor yn awtomatig.

Mae `menu([[pick, iconClass?], ...])` yn defnyddio [DropMenu](https://webc.site/zh/ui/DropMenu), ac ar ôl dewis, gelwir `pick(trigger)`. Gall `init(title, label_li)` a ddychwelir ddiweddaru'r testun yn lleol. Ychwanegwch wrandawyr ychwanegol a ffwythiannau clirio cydrannau is i `un_li`, a gelwir `unmount()` pan fyddwch yn gadael y dudalen.

## Paramedrau ac allforiadau

Mae `ManageList(dom, item_li, priority, render)` yn dychwelyd ffwythiant dadsefydlu.

- `dom` yw'r cynhwysydd i'w gysylltu, `item_li` yw'r trefniant data gwreiddiol, mae `priority(item)` yn dychwelyd blaenoriaeth rifol wedi'i threfnu'n sefydlog o'r uchaf i'r isaf, a ni chaiff y trefniant gwreiddiol ei haddasu.
- Mae `render(item, context)` yn creu cynnwys ar gyfer pob elfen data; mae `context` yn cynnwys `row`, `tools`, `menu` a `un_li`. `row` yw nod y rhes brif, `tools` yw nod yr ardal offer, ac mae `un_li` yn casglu gwrandawyr a ffwythiannau clirio cydrannau is.
- Mae `menu(action_li)` yn creu menu gweithrediadau; mae pob elfen yn `action_li` yn `[pick, iconClass?]`, ac mae'n dychwelyd ffwythiant sefydlu DropMenu, `init(title, label_li)`.
