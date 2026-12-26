# Seznam s prednostmi in menijem ukrepov

Elementi se prikažejo po padajočem vrstnem redu glede na prednostnost; elementi z enako prednostnostjo ohranijo prvotno zaporedje. Primerno za postavitev trenutnega računa ali glavnih kontaktnih podatkov v prvo vrstico. Prvotni seznam se ne spremeni.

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
    init(name, ['Izberi'])
  }
)
```

`render(item, { row, tools, menu, un_li })` se izvede enkrat za vsak element podatkov. Glavno vsebino pripišite v `row`, avatar ali dodatne gumbe pa v `tools`. Če je območje orodij prazno, se samodejno izpusti.

`menu([[pick, iconClass?], ...])` uporablja [DropMenu](https://webc.site/zh/ui/DropMenu); po izbiri se pokliče `pick(trigger)`. Vrnjena funkcija `init(title, label_li)` omogoča posodobitev besedila na mestu. Dodatne poslušalce in funkcije za odstranjevanje podkomponent dodajte v `un_li`; ob zapustitvi strani pokličite `unmount()`.

## Parametri in izvozi

`ManageList(dom, item_li, priority, render)` vrne funkcijo za odstranitev.

- `dom` je gostitelj, `item_li` je prvotna poljubna matrika podatkov, `priority(item)` pa vrne številsko prednostnost. Elementi se stabilno razvrstijo po padajočem vrstnem redu, prvotna poljubna matrika pa se ne spremeni.
- `render(item, context)` ustvari vsebino za vsak element podatkov; `context` vsebuje `row`, `tools`, `menu` in `un_li`. `row` je vozlišče glavne vrstice, `tools` vozlišče območja orodij, `un_li` pa zbira poslušalce in funkcije za odstranjevanje podkomponent.
- `menu(action_li)` ustvari meni ukrepov; vsak element v `action_li` je oblike `[pick, iconClass?]`. Vrne inicializacijsko funkcijo DropMenu `init(title, label_li)`.
