# Lista z priorytetami i menu operacji

Elementy są wyświetlane w kolejności od najwyższego do najniższego priorytetu; elementy o tym samym priorytecie zachowują pierwotną kolejność. Nadaje się do umieszczenia bieżącego konta lub głównego kontaktu w pierwszym wierszu. Pierwotna lista nie zostaje zmodyfikowana.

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
    init(name, ['Wybierz'])
  }
)
```

`render(item, { row, tools, menu, un_li })` jest wykonywana raz dla każdego elementu danych. Treść główna jest przypinana do `row`, a awatar lub dodatkowe przyciski do `tools`. Gdy obszar narzędzi jest pusty, zostaje automatycznie pominięty.

`menu([[pick, iconClass?], ...])` wykorzystuje [DropMenu](https://webc.site/zh/ui/DropMenu); po dokonaniu wyboru wywoływana jest funkcja `pick(trigger)`. Zwrócona funkcja `init(title, label_li)` umożliwia aktualizację treści w miejscu. Dodatkowe nasłuchiwacze i funkcje czyszczenia podskładników należy dodać do `un_li`; przy opuszczaniu strony wywołuje się `unmount()`.

## Parametry i eksport

`ManageList(dom, item_li, priority, render)` zwraca funkcję odmontowania.

- `dom` to kontener montowania, `item_li` to pierwotna tablica danych, `priority(item)` zwraca priorytet liczbowy; elementy są stabilnie sortowane od najwyższego do najniższego, pierwotna tablica nie zostaje zmodyfikowana.
- `render(item, context)` tworzy treść dla każdego elementu danych; `context` zawiera `row`, `tools`, `menu` oraz `un_li`. `row` to węzeł wiersza głównego, `tools` to węzeł obszaru narzędzi, `un_li` zbiera nasłuchiwacze i funkcje czyszczenia podskładników.
- `menu(action_li)` tworzy menu operacji; każdy element `action_li` ma postać `[pick, iconClass?]`, zwracana jest funkcja inicjalizacji DropMenu: `init(title, label_li)`.
