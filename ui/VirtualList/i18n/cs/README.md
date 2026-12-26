# VirtualList Virtuální seznam

V kombinaci s `Scroll` vykresluje dlouhý seznam podle aktuálně viditelné oblasti a podporuje řádkování i mřížkové řádky o stejné výšce. Ukázka obsahuje deset tisíc záznamů.

`VirtualList(view, list, estimate, render, grid = false)` vrací `{ init, reveal, unmount }`.

- `view` přijímá `scrollView(inner)`, `list` je prvek obsahující možnosti, obvykle tedy `inner`.
- `estimate` udává odhadovanou výšku každého řádku v pixelech, bez odstupů mřížky. Pro vícesloupcovou mřížku předejte `grid = true`.
- `render(start, end)` synchronně aktualizuje přímé podprvky; rozsah zahrnuje počáteční hodnotu, ale nikoli koncovou. Při kliknutí přičtěte k místnímu pořadovému číslu `start`.
- `init(count)` po změně dat resetuje polohu. Při maximálně 32 položkách se rovnou vykreslí všechny.
- `reveal(index, block)` posune na zadanou položku. Ve výchozím nastavení se posune pouze o nutnou vzdálenost; lze také předat `'center'` pro zarovnání na střed.
- `unmount()` odhlásí posluchače a obnoví zástupné styly. Podprvky seznamu spravuje volající kód.
