# VirtualList Rhestr Firtuol

Gyda `Scroll`, mae'n rhoi cynnwys rhestr hir yn ôl yr ardal weladwy, gan gefnogi newid llinell a rhesi grid â'r un uchder. Mae'r demo yn cynnwys deg mil o gofnodion.

`VirtualList(view, list, estimate, render, grid = false)` yn dychwelyd `{ init, reveal, unmount }`.

- `view` yn derbyn `scrollView(inner)`, ac mae `list` yn elfen sy'n cynnwys yr opsiynau, fel arfer `inner` ei hun.
- `estimate` yw uchder amcangyfrifol pob rhes, mewn pixelau, heb y bwlch rhwng gridiau. Ar gyfer gridiau amlgolofn, pasiwch `grid = true`.
- `render(start, end)` yn diweddaru elfennau isod uniongyrchol mewn modd cydsynol, gan gynnwys y pwynt cychwyn ond heb y pwynt terfyn. Wrth glicio, rhaid ychwanegu `start` at y rhif lleol.
- `init(count)` yn ailosod y safle ar ôl i'r data newid. Pan fo hyd at 32 eitem, mae'n rhoi cynnwys pob un yn uniongyrchol.
- `reveal(index, block)` yn pwyntio at yr eitem benodol; yn ddiofyn, mae'n sgrolio'r pellter angenrheidiol yn unig, ond gellir hefyd basio `'center'` i'w ganoli.
- `unmount()` yn canslo'r gwrando ac yn adfer y steilau lleoli; mae'r elfennau isod yn y rhestr yn cael eu rheoli gan y galw.
