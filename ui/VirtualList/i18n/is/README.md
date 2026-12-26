# VirtualList Sýndarlisti

Notað ásamt `Scroll` til að birta langa lista innan sjónmörkum; styður línubrot og jafnhæðar reitaraðir. Sýningin inniheldur tíu þúsund færslur.

`VirtualList(view, list, estimate, render, grid = false)` skilar `{ init, reveal, unmount }`.

- `view` fær `scrollView(inner)` sem inntak, og `list` er elementið sem inniheldur valkostina, yfirleitt einmitt `inner`.
- `estimate` er áætlað hæð hverrar línu í pixlum, án bilanna milli reita. Fyrir reitaraðir með fleiri dálka skal setja `grid = true`.
- `render(start, end)` uppfærir bein undirelement samstundis; bilið er lokað í byrjun en opið í enda. Við smellu skal leggja `start` við staðbundna raðnúmerið.
- `init(count)` endurstillir staðsetninguna þegar gögnin breytast. Ef færslurnar eru 32 eða færri eru allar birtar beint.
- `reveal(index, block)` færir sýnina á tiltekna færslu. Sjálfgefið er að fletta aðeins það sem nauðsynlegt er, en einnig má setja `'center'` til að miðja hana.
- `unmount()` aflýsir hlustunum og endurstillir staðgengilsstíla; undirelement listans eru stjórnað af þeim sem kallar á aðferðina.
