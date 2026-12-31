# Ngarkimi paraprak i moduleve

`preload(loader)` kthen `[load, peek]`. Ngarkimi fillon vetëm me thirrjen e parë të `load()`; thirrjet konkurrente për të njëjtin module përdorin të njëjtin Promise. Pasi të dështojë, thirrja e radhës e ngarkon përsëri. `peek()` kthen në mënyrë sinkrone module-in e ngarkuar; nëse ngarkimi nuk ka përfunduar ende, kthen `undefined`.

`onIntent(button, load)` kryen ngarkim paraprak kur treguesi hyn, butoni shtypet ose elementi merr fokus nga tastiera, dhe kthen funksionin për heqjen e dëgjimit. Rekomandohet të ngarkohen paraprak vetëm modulet; të dhënat e biznesit të kërkohen pas klikimit të përdoruesit, ndërsa pritja dhe mundësia për riprovim të shfaqen me `lazyView` ose `lazyDialog`.

## Parametrat dhe eksportet

- `loadCached(loader)` kthen një funksion ngarkimi. Thirrja e parë dhe thirrjet konkurrente ndajnë të njëjtin Promise; pas suksesit, vlera e ruajtur në keshë kthehet në mënyrë sinkrone, ndërsa në rast dështimi mund të provohet sërish. Është e përshtatshme për skenarët ku nevojitet montimi sinkron i komponentëve të ngarkuar.
- `loadOnce(loader)` kthen vetëm funksionin e ngarkimit; është i përshtatshëm për butona dhe dritare që nuk kanë nevojë të lexojnë rezultatet në mënyrë sinkrone. Thirrjet konkurrente përdorin të njëjtin Promise dhe, pas dështimit, mund të provohen përsëri.
- `preload(loader)`: `loader()` kthen një Promise ose rezultatin e importimit të një moduleje që mund të pritet. `load()` kthen Promise-n e përbashkët të ngarkimit; në rast dështimi, memorja e përkohshme zbrihet për riprovim në thirrjen e radhës, ndërsa `peek()` kthen module-in e përfunduar.
- `onIntent(el, load)`: dëgjon ngjarjet `pointerenter`, `pointerdown` dhe `focus` të `el` dhe thërret `load()`, duke kthyer funksionin për heqjen e dëgjimit. Kur aktivizohet ngjarja, gabimet e ngarkimit shpërdorohen; ngarkimi zyrtar mund të thirret sërish dhe të trajtojë gabimet.
