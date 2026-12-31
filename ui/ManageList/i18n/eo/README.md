# Listo kun prioritato kaj operacia menuo

Montrata laŭ prioritato de la plej alta al la plej malalta; elementoj kun sama prioritato konservas sian originan sinsekvon. Taŭgas meti la aktualan konton aŭ ĉefan kontaktmetodon en la unuan vicon. La origina listo ne estas modifata.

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
    init(name, ['Elekti'])
  }
)
```

`render(item, { row, tools, menu, un_li })` plenumatas unufoje por ĉiu datumero. Metu la ĉefan enhavon al `row`, kaj profilbildon aŭ kromajn butonojn al `tools`. Se la ilareo estas malplena, ĝi estas aŭtomate preterlasata.

`menu([[pick, iconClass?], ...])` uzas [DropMenu](https://webc.site/zh/ui/DropMenu); post elekto oni vokas `pick(trigger)`. La redonita `init(title, label_li)` povas ĝisdatigi la tekston surloke. Aldonu kromajn aŭskultantojn kaj funkciojn por forigi subkomponantojn al `un_li`; forlasinte la paĝon, voku `unmount()`.

## Parametroj kaj eksportoj

`ManageList(dom, item_li, priority, render)` redonas funkcion por malŝargi.

- `dom` estas la montada ujo, `item_li` estas la origina datumaro, kaj `priority(item)` redonas numeran prioritaton. Elementoj estas stabile ordigitaj de la plej alta al la plej malalta prioritato, kaj la origina datumaro ne estas modifata.
- `render(item, context)` kreas enhavon por ĉiu datumero; `context` enhavas `row`, `tools`, `menu` kaj `un_li`. `row` estas la nodo de la ĉefa vico, `tools` estas la nodo de la ilareo, kaj `un_li` kolektas aŭskultantojn kaj funkciojn por forigi subkomponantojn.
- `menu(action_li)` kreas operacian menuon; ĉiu elemento de `action_li` estas `[pick, iconClass?]`, kaj la funkcio redonas la komencajnigan funkcion `init(title, label_li)` de DropMenu.
