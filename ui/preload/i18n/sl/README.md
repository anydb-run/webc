# Prednaložitev modulov

`preload(loader)` vrne `[load, peek]`. Nalaganje se začne šele ob prvem klicu `load()`; sočasni klici istega modula si delijo eno samo obljubo. Ob neuspehu se ob naslednjem klicu nalaganje ponovi. `peek()` sinhrono vrne že naloženi modul, če pa nalaganje še ni končano, vrne `undefined`.

`onIntent(button, load)` prednaloži modul ob vstopu kazalca, pritisku ali osredotočitvi prek tipkovnice in vrne funkcijo za odstranitev poslušalcev. Priporočljivo je prednaložiti samo modul, poslovne podatke pa zahtevati šele po uporabnikovem kliku; za prikaz čakanja in ponovnega poskusa uporabite `lazyView` ali `lazyDialog`.

## Parametri in izvozi

- `loadCached(loader)` vrača funkcijo za nalaganje. Prvi klic in sočasni klici si delijo isti Promise; ob uspehu se sinhrono vrne shranjena vrednost, ob neuspehu pa je mogoče poskusiti znova. Primerno za scenarije, v katerih je treba sinhrono priklopiti že naložene komponente.
- `loadOnce(loader)` vrne samo funkcijo za nalaganje in je primerna za gumbe ter pojavna okna, pri katerih sinhronega branja rezultata ni treba. Sočasni klici si delijo eno samo obljubo, po neuspehu pa je mogoče ponoviti poskus.
- `preload(loader)`: `loader()` vrne obljubo ali rezultat uvoza modula, ki ga je mogoče počakati. `load()` vrne skupno obljubo za nalaganje; ob neuspehu se predpomnilnik počisti, da je mogoče ponoviti poskus, `peek()` pa vrne že končani modul.
- `onIntent(el, load)`: posluša dogodke `pointerenter`, `pointerdown` in `focus` na `el` ter ob njih pokliče `load()`, pri čemer vrne funkcijo za odstranitev poslušalcev. Ob sprožitvi dogodka se napake pri nalaganju prezrejo, pravo nalaganje pa je mogoče znova sprožiti s klicem `load()` in obravnavo napak.
