# VirtualList virtuálny zoznam

V kombinácii s `Scroll` vykresľuje dlhé zoznamy iba v rámci viditeľnej oblasti; podporuje zalomenie riadkov aj riadky v mriežke s rovnakou výškou. Ukážka obsahuje desaťtisíc záznamov.

`VirtualList(view, list, estimate, render, grid = false)` vracia `{ init, reveal, unmount }`.

- `view` prijíma `scrollView(inner)`, pričom `list` je prvok obsahujúci možnosti, zvyčajne práve `inner`.
- `estimate` predstavuje odhadovanú výšku každého riadka v pixeloch, bez medzier medzi stĺpmi mriežky. Pre mriežku s viacerými stĺpmi odovzdajte `grid = true`.
- `render(start, end)` synchronicky aktualizuje priame podprvky; rozsah zahŕňa počiatočnú hodnotu, nie koncovú. Pri kliknutí sa lokálne poradové číslo sčíta s `start`.
- `init(count)` po zmene údajov obnoví polohu. Ak je najviac 32 položiek, všetky sa vykreslia priamo.
- `reveal(index, block)` posunie zobrazenie na zadanú položku. Predvolene sa posunie iba o nevyhnutnú vzdialenosť; možno tiež odovzdať `'center'` na zarovnanie do stredu.
- `unmount()` odpojí sledovanie a obnoví štýly záložných prvkov; podprvky zoznamu spravuje volajúca strana.
