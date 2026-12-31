# VirtualList (virtuele lijst)

Combineer met `Scroll` om lange lijsten te renderen binnen het zichtbare bereik, met ondersteuning voor regeleinden en gelijkhoge rasterrijen. De demo bevat tienduizend records.

`VirtualList(view, list, estimate, render, grid = false)` retourneert `{ init, reveal, unmount }`.

- `view` ontvangt `scrollView(inner)`; `list` is het element dat de opties bevat, meestal gewoon `inner`.
- `estimate` is de geschatte hoogte per rij in pixels, exclusief rasterafstand. Geef `grid = true` door voor meerkolomsrasters.
- `render(start, end)` werkt de directe subelementen synchroon bij; het bereik is inclusief het startpunt en exclusief het eindpunt. Voeg bij klikken de lokale index op bij `start`.
- `init(count)` reset de positie na dataveranderingen. Bij maximaal 32 items worden ze allemaal direct gerenderd.
- `reveal(index, block)` navigeert naar het opgegeven item. Standaard wordt alleen de nodige afstand gescrold; je kunt ook `'center'` doorgeven om het te centreren.
- `unmount()` verwijdert de listeners en herstelt de placeholder-stijl. De subelementen van de lijst worden door de aanroeper beheerd.
