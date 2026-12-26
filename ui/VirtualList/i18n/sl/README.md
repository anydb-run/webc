# VirtualList virtualni seznam

V kombinaciji s `Scroll` izriše dolge sezname glede na vidno območje, podpira prelom vrstic in vrstice v mreži z enako višino. Primer vsebuje deset tisoč zapisov.

`VirtualList(view, list, estimate, render, grid = false)` vrne `{ init, reveal, unmount }`.

- `view` prejme `scrollView(inner)`, `list` pa je element, ki vsebuje možnosti; običajno je to `inner`.
- `estimate` je ocenjena višina vsake vrstice v slikovnih pikah, brez razmikov med mrežnimi celicami. Za večstolpčno mrežo podajte `grid = true`.
- `render(start, end)` sinhrono posodobi neposredne podelemente; območje vključuje začetno točko, ne pa končne. Ob kliku je treba lokalnemu indeksu dodati `start`.
- `init(count)` ponastavi položaj po spremembi podatkov. Do 32 elementov se izrišejo neposredno vsi.
- `reveal(index, block)` premakne pogled do določenega elementa; privzeto se pomakne le za nujno razdaljo, lahko pa podate tudi `'center'`, da se element osredišči.
- `unmount()` prekine poslušanje in obnovi nadomestne sloge; podelemente seznama upravlja klicatelj.
