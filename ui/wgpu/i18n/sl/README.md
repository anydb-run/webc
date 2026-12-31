# Lahki WebGPU runtime primitivi

Lahek WebGPU runtime primitives za premožke WebC 3D. Čisti JS moduli, brez stilov in demonstracij, podpira neposredni uvoz po datotekah in tree-shaking optimizacijo. Katalog je po odgovornosti razdeljen na tri plasti: jedro korenskega runtime-a, `geo/` geometrija in poti, `draft/` risanje, palete in shaderji fragmentov.

## Jedro runtime-a (korenska plast)

- `_.js`: izvozi `mount(host, init)` (upravljanje adapterja, naprave, izgube naprave, asinhrono ohranjanje življenja, `onLeave` varna mreža in idempotentno razpovezovanje) in `observe(host, onState)` (unificirano spremljanje vidnosti vpogleda, skritja strani, povečanja in zmanjšanja dinamičnih učinkov)
- `scope.js`: izvozi LIFO tovaro razpoložljivosti virov, vrne `[own, slot, dispose, guard]`, unificirano obdeluje ponastavitev ob neuspehu asinhronih inicializacij, zamenjava in sproščanje spremenljivega ene-virovnega mesta ter takojšnjo uničenje novih virov po razpovezavi
- `loop.js`: izvozi gonilno zanko in konstante `READY`, `SKIP`, `STOP`, `NEXT`, unificirano upravlja `requestAnimationFrame`, prebujanje mirovnega časovalca, pavzo zmanjšanja dinamičnih učinkov (ki jo je mogoče izrecno onemogočiti z `pause_reduced`) in preklop stanja pripravljenosti
- `point.js`: izvozi `pointHost`, `pointDoc`, `ndcOf` in `pointNdc`, temelji na `dom/point.js` in ponovno uporabi globalne pointer dogodke, vsak frame združi v eno branje postavitve in unificirano obdelavo izgube fokusa, zapuščanja in ponastavitve ob spremembi vidnega področja
- `gpu.js`: izvozi `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (ob prenosu števila bajtov le rezervira, ob prenosu podatkov pa tudi naloži), `frameMake` (deli uniforme na vezavi 0 in enkratno oddajo), `attachMake`, `textureMake` (ob neuspešnem nalaganju samodejno uniči teksturo), `canvasRelease` (ponastavi začasno 2D platno na 0, da WebKit pravočasno sprosti pomnilnik), `pixelScale`, `dirtySync`, `canvasSize` in `contextInit`
- `pipeline.js`: izvozi `ADDITIVE`, `solidPipeline` (večvzorčni globinski cevovod), `flatPipeline` (ploski cevovod brez medpomnilnika z enim vzorcem) in `quadPipeline` (cevovod z enim vzorcem za delce / čezcelične trikotne trakove; za neprozor izhod prenesite `false` za izklop mešanja)
- `solid.js`: enkapsulira kanal večkratnega vzorčenja za mrež s edinim indeksom (združen v en sam `GPUBuffer`) in edin uniformni blok, notranje prek `scope.js` zagotavlja ponastavitev inicializacije in idempotentno sprostitev, vrne `[draw, stop, drop]`
- `target.js`: čisto 2D platno uporablja `flatTarget` in ne rezervira globinskega prilodka. 3D platno upravlja ponovno uporabne barvne in globinske prilodke; pri enem vzorcu neposredno piše na platno in rezervira le globinski prilodek. Ob prehodu v plosko fazo ali spremembi velikosti samodejno sprosti in znova ustvari prilodke; ob neuspešni rezervaciji samodejno povrne že ustvarjene prilodke.
- Kombinirani poslušalca `onDetach` in `onLeave` za zapuščanje platna s strani vozlišča in odjava strani – glej `detach.js` v [dom](../../../dom/i18n/zh/README.md)

## Geometrija in poti (`geo/`)

- `geo/strip.js`: združevanje trikotničnih pasov prek degeneriranih trikotnikov, za obhod problema v Safari, kjer ponovni začetek `0xffff` vrže celotno izrisanje
- `geo/svgPath.js`: izvozi `strokePath`, `tracePath`, `contourSpans` in `extrudeRibs`, za ponovno uporabo obrobne črte in stiskalnih povezav v 3D žičnem prekritju
- `geo/pen.js`: izvozi projiciranje šestnajsteričnih poti zaporedja potez 16×16 in izračun prekrivnih intervalov sosednjih potez `writingSpan(from, to)`

## Risanje in shaderji fragmentov (`draft/`)

- `draft/_.js`: enotno izvozi skupno trajanje risanja `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, skupne krivulje iztiskanja (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), valovanje gladine tekočine (`MENISCUS`), podpikselne poševne črte (`HATCH`), senčenje tankih vmesnih plasti (`SPACER`), obris (`PEN`), analitične odseke (`SEGMENT`), križni koordinatni osi (`AXES`), inženirsko mrežo (`GRID`), polnjenje gladine tekočine (`LIQUID_FILL`), kontaktno senco (`CONTACT_SHADOW`) in prilagajoči ozek zaključni rob (`SEAM_FADE`)
- `draft/stack.js`: izvozi čisto izračunsko funkcijo prekrivanja `stackPress`, v vrstnem redu od zgoraj navzdol izračuna `[lower, upper, cap, impact]` čisto medplasti in dušeno stikno udarno, za ponovno uporabo pri stiskanju 3D grb in pisav
- `draft/letter.js`: unificirani parametrični odmiki za grbe in stereoskopske pisave (`YAW` do `PALETTE`), `paramsMake()`, `wordTheme()` in `themeApply()`, ter konstante za valovanje, ostrost in zamik faze
- `draft/enamel.js`: izvozi skupne fragmente WGSL za barvanje površine, presečne črte in dvig, za ponovno uporabo v [stereoskopskih grbih](../../../Word3d/i18n/zh/README.md) in [stereoskopskih pisavah](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: izvozi skupne fragmente shaderjev `ROTATE` in `BAND`
- Napredek animacije, konstante radianov in funkcije sledenja so v [ease](../../../ease/i18n/zh/README.md); uvoženi po potrebi iz `../ease/_.js`
