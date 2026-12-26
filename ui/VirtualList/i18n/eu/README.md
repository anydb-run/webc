# VirtualList Zerrenda birtuala

`Scroll` osagaiarekin batera, zerrenda luzeak ikusgai dagoen tartean errendatzen ditu; lerro-aldaketak eta altuera bereko sareta-lerroak onartzen ditu. Demok hamar mila erregistro ditu.

`VirtualList(view, list, estimate, render, grid = false)` funtzioak `{ init, reveal, unmount }` itzultzen du.

- `view` parametroak `scrollView(inner)` jasotzen du; `list` parametroa aukerak barne hartzen dituen elementua da, eta normalean `inner` bera da.
- `estimate` parametroak lerro bakoitzaren altuera estimatua adierazten du, pixeletan, sareta-tartekaturik barne hartu gabe. Zutabe anitzeko sareta bat erabiltzeko, pasa `grid = true`.
- `render(start, end)` funtzioak zuzeneko azpielementuak sinkronikoki eguneratzen ditu; tartea hasierako indizea barne hartzen du, amaierakoa izan ezik. Klik egitean, tokiko indizeari `start` gehitu behar zaio.
- `init(count)` funtzioak posizioa berrabiarazten du datuak aldatu ondoren. Gehienez 32 elementu badira, guztiak zuzenean errendatzen ditu.
- `reveal(index, block)` funtzioa adierazitako elementura kokatzen du; lehenetsita, behar den distantzia bakarrik eskulatzen du, baina `'center'` balioa pasatuz gero, elementua erdian jartzen du.
- `unmount()` funtzioak entzuleak kentzen ditu eta leku-izendapenaren estiloa lehengoratzen du; zerrendaren azpielementuak deitzaileak kudeatzen ditu.
