# preload moduluen aurrekargatzea

`preload(loader)` `[load, peek]` itzultzen du. `load()` lehen deialdian hasten da kargatzea; moduluren deialdi konkurrenteek Promise bera partekatzen dute. Huts eginez gero, hurrengo deialdian berriz kargatzen da. `peek()` modu berean modulu kargatua itzultzen du; oraindik amaitu ez bada, `undefined` itzultzen du.

`onIntent(button, load)` aurrekargatzen du markatzailea elementua sartzean, sakatzean edo teklatuaren fokua jartzean, eta entzulea kendu egiteko funtzioa itzultzen du. Gomendagarria da modulua aurrekargatzea soilik; erabiltzaileak klik egin ondoren eskatu datu nagusiak, eta `lazyView` edo `lazyDialog` erabili itxarota eta berriz saiatzeko egoera erakusteko.

## Parametroak eta esportazioak

- `loadCached(loader)` funtzio kargatu bat itzultzen du. Lehen deialdiak eta deialdi konkurrenteek Promise bera partekatzen dute; arrakastaz gero, behar bezala itzultzen da balioa, eta huts eginez gero, berriro saia daiteke. Kargatutako osagaiak modu sinkronoan muntatu behar diren egoeretarako egokia da.
- `loadOnce(loader)` kargatzeko funtzioa soilik itzultzen du; emaitza modu berean irakurri behar ez duten botoien eta dialoguen kasurako egokia da. Deialdi konkurrenteek Promise bera partekatzen dute, eta huts eginez gero, berriz saia daiteke.
- `preload(loader)`: `loader()` funtzioak Promise bat edo modulua inportatzeko itxaroten daitekeen emaitza bat itzultzen du. `load()` funtzioak kargatzeko Promise partekatua itzultzen du; huts eginez gero, cache-a garbitzen du hurrengo saioan berriz saiaiteko, eta `peek()` amaitutako modulua itzultzen du.
- `onIntent(el, load)`: `el` elementuaren `pointerenter`, `pointerdown` eta `focus` gertaerak entzuten ditu eta `load()` deitzen du; entzulea kendu egiteko funtzioa itzultzen du. Gertaerak piztean, kargatze-erroreak ez dira kontuan hartzen; kargatze ofizialean, `load()` berriz deitu eta erroreak kudeatu daitezke.
