# Listă cu prioritate și meniu de operațiuni

Afișează elementele în ordine descrescătoare a priorității; la priorități egale se păstrează ordinea inițială. Potrivit pentru a plasa contul curent sau datele de contact principale pe primul rând. Lista originală nu este modificată.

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
    init(name, ['Selectare'])
  }
)
```

`render(item, { row, tools, menu, un_li })` se execută o dată pentru fiecare element. Atașați conținutul principal la `row`, iar avatarul sau butoanele suplimentare la `tools`. Zona de instrumente este omisă automat când este goală.

`menu([[pick, iconClass?], ...])` utilizează [DropMenu](https://webc.site/zh/ui/DropMenu); după selectare se apelează `pick(trigger)`. Funcția returnată `init(title, label_li)` poate actualiza textul direct la fața locului. Adăugați ascultătorii suplimentari și funcțiile de curățare ale subcomponentelor în `un_li`; la părăsirea paginii apelați `unmount()`.

## Parametri și exporturi

`ManageList(dom, item_li, priority, render)` returnează o funcție de dezinstalare.

- `dom` este containerul de montare, `item_li` este tabloul original de date, iar `priority(item)` returnează o prioritate numerică. Elementele sunt sortate stabil în ordine descrescătoare, iar tabloul original nu este modificat.
- `render(item, context)` creează conținutul pentru fiecare element; `context` conține `row`, `tools`, `menu` și `un_li`. `row` este nodul rândului principal, `tools` este nodul zonei de instrumente, iar `un_li` colectează ascultătorii și funcțiile de curățare ale subcomponentelor.
- `menu(action_li)` creează un meniu de operațiuni; fiecare element din `action_li` are forma `[pick, iconClass?]`. Returnează funcția de inițializare a DropMenu, `init(title, label_li)`.
