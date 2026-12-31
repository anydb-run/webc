# Přednačítání modulů

`preload(loader)` vrací `[load, peek]`. K načtení dochází až při prvním volání `load()`. Souběžná volání pro stejný modul sdílejí jeden Promise. Po neúspěchu se při příštím volání načtení opakuje. `peek()` synchronně vrací již načtený modul; pokud není načtení dokončeno, vrací `undefined`.

`onIntent(button, load)` provádí přednačtení při najetí kurzoru, stisknutí tlačítka nebo získání klávesového zaměření a vrací funkci pro odhlášení. Doporučuje se přednačítat pouze modul a teprve po kliknutí uživatele požadovat provozní data. Pro zobrazení čekání a možnosti opětovného pokusu použijte `lazyView` nebo `lazyDialog`.

## Parametry a exporty

- `loadCached(loader)` vrací funkci pro načtení. Při prvním i souběžném volání sdílí stejný objekt Promise. Po úspěchu synchronně vrací uloženou hodnotu, při selhání lze pokus zopakovat. Je vhodné pro případy, kdy je nutné synchronně namontovat již načtenou komponentu.
- `loadOnce(loader)` vrací pouze funkci pro načtení a hodí se pro tlačítka a vyskakovací okna, která nepotřebují synchronně číst výsledek. Souběžná volání sdílejí stejný Promise a po neúspěchu lze pokus zopakovat.
- `preload(loader)`: `loader()` vrací Promise nebo výsledek importu modulu, na který lze čekat. `load()` vrací sdílený Promise pro načtení; při neúspěchu se mezipaměť vyčistí, aby byl možný další pokus. `peek()` vrací již dokončený modul.
- `onIntent(el, load)`: naslouchá událostem `pointerenter`, `pointerdown` a `focus` na `el` a při jejich výskytu volá `load()`. Vrací funkci pro odhlášení. Při spuštění události se chyby načtení ignorují; při následném oficiálním načtení lze `load()` znovu zavolat a chyby zpracovat.
