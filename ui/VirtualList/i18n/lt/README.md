# VirtualVirtualus sąrašas

Derinant su `Scroll`, ilgą sąrašą atvaizduojama pagal matomą sritį; palaikomas eilučių keitimas ir vienodo aukščio tinklelio eilutės. Demonstracijoje – dešimt tūkstančių įrašų.

`VirtualList(view, list, estimate, render, grid = false)` grąžina `{ init, reveal, unmount }`.

- `view` perduodama į `scrollView(inner)`, `list` – elementas, kuriame talpinamos parinktys, paprastai tai yra `inner`.
- `estimate` – prognozuojamas eilutės aukštis pikseliais, be tinklelio tarpų. Kelių stulpelių tinkleliui nurodykite `grid = true`.
- `render(start, end)` sinchroniškai atnaujina tiesioginius dukterinius elementus; diapazonas apima pradžią, bet ne pabaigą. Spustelėjus vietinį indeksą reikia pridėti prie `start`.
- `init(count)` po duomenų pasikeitimo iš naujo nustato padėtį. Kai elementų 32 ar mažiau, visi atvaizdomi tiesiogiai.
- `reveal(index, block)` nustato nurodytą elementą; pagal nutylėjimą suverčiama tik reikalingu atstumu, galima perduoti `'center'`, kad elementas būtų centruojamas.
- `unmount()` atšaukia stebėjimą ir atgauna rezervuotos vietos stilius; sąrašo dukterinius elementus valdo šaukiantysis.
