# VirtualList Virtuele lys

Werk saam met `Scroll` om lang lyste volgens die sigbare area te lewer; ondersteun reëlomskakeling en roosterrye met gelyke hoogte. Die demonstrasie bevat tienduisend rekords.

`VirtualList(view, list, estimate, render, grid = false)` gee `{ init, reveal, unmount }` terug.

- `view` ontvang `scrollView(inner)`; `list` is die element wat die opsies huisves, gewoonlik presies `inner`.
- `estimate` is die geraamde hoogte per ry in piksels, sonder roosterruimte. Vir meerkolomroosters, gee `grid = true` aan.
- `render(start, end)` werk die regstreekse subelemente sinchronies by; die reikwydte sluit die beginpunt in, maar nie die eindpunt nie. By 'n klik moet die plaaslike indeks met `start` opgetel word.
- `init(count)` herstel die posisie nadat die data verander het. Wanneer daar hoogstens 32 items is, word almal direk gelewer.
- `reveal(index, block)` beweeg na die aangeduide item. Standaard rol dit net die nodige afstand; jy kan ook `'center'` oordra om dit te sentreer.
- `unmount()` verbreek die luisteraars en herstel die knipstukstyl; die lys se subelemente word deur die aanroeper bestuur.
