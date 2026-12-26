# Listi með forgangi og aðgerðavalmynd

Sýnir atriðin í lækkandi forgangsröð; atriði með sama forgangi varðveita upprunalega röð. Hentar til að setja núverandi reikning eða aðal samskiptaupplýsingar efst. Upprunalegi listinn er ekki breyttur.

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
    init(name, ['Velja'])
  }
)
```

`render(item, { row, tools, menu, un_li })` er keyrt einu sinni fyrir hverja gögn. Festu aðalefnið við `row` og fletti eða viðbótarhnappa við `tools`. Ef verkfærasvæðið er autt er því sleppt sjálfkrafa.

`menu([[pick, iconClass?], ...])` notar [DropMenu](https://webc.site/zh/ui/DropMenu) og kallar `pick(trigger)` eftir vali. `init(title, label_li)` sem skilað er getur uppfært textann á staðnum. Bættu viðbótarhlustunum og fallum til að hreinsa undirþætti við `un_li`; þegar farið er af síðunni er `unmount()` kallað.

## Stiklar og útflutningur

`ManageList(dom, item_li, priority, render)` skilar afritunarfalli.

- `dom` er festingartangi, `item_li` er upprunalega gagnafylkið og `priority(item)` skilar töluformlegu forgangi. Gögnin eru stöðugt raðuð í lækkandi forgangsröð án þess að upprunalega fylkið sé breytt.
- `render(item, context)` býr til efni fyrir hvert gagn. `context` inniheldur `row`, `tools`, `menu` og `un_li`. `row` er hnútur aðalraðarinnar, `tools` er hnútur verkfærasvæðisins og `un_li` safnar hlustunum og föllum til að hreinsa undirþætti.
- `menu(action_li)` býr til aðgerðavalmynd. Hvert atriði í `action_li` er `[pick, iconClass?]` og fallið skilar upphafsstillingarfalli DropMenu, `init(title, label_li)`.
