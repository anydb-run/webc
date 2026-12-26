# VirtualList virtuaalne loend

Kasutatakse koos `Scroll`-iga, et renderdata pikki loendeid nähtava vaatevälja põhjal; toetab ridade murdmist ja võrdse kõrgusega ruudustikuridu. Näites on kümme tuhat kirjet.

`VirtualList(view, list, estimate, render, grid = false)` tagastab `{ init, reveal, unmount }`.

- `view`-ile edastatakse `scrollView(inner)`; `list` on element, mis mahutab valikud, tavaliselt just `inner`.
- `estimate` on iga rea hinnanguline kõrgus pikslites, ruudustiku vahekauguseid arvestamata. Mitme veeruga ruudustiku korral edastage `grid = true`.
- `render(start, end)` uuendab sünkroonselt otsealamelemente; vahemik sisaldab alguspunkti, kuid mitte lõpppunkti. Klõpsamisel tuleb kohalikule indekstile lisada `start`.
- `init(count)` nobutab asukoha andmete muutumisel. Kuni 32 elemendi korral renderdatakse need kõik otse.
- `reveal(index, block)` suunab vaate määratud elemendile; vaikimisi keritakse ainult vajalikku vahemaa, kuid võib edastada ka `'center'`, et element vaatekeskele tuua.
- `unmount()` eemaldab kuulajad ja taastab hoidikustilist; loendi alamelementide haldab kutsuja.
