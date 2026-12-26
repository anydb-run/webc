# Ligte WebGPU-runtimeprimitives

Ligte WebGPU-runtimeprimitiewe vir WebC 3D-aktiewe. Puur JS-modules, sonder stiele of demonstrasies, ondersteun direkste inskorting per lêer en tree-shaking. Die katalogus is volgens verantwoordelikheid in drie lae verdeel: kernruntime op die wortellaag, `geo/` vir geometrie en paaie, `draft/` vir ontwerp, palet en skaduerfragmente.

## Kernruntime (wortellaag)

- `_.js`: Voer `mount(host, init)` uit (bestuur aanpassers, toestelle, toestelverlies, asinkrone lewensblywendheid, `onLeave`-veiligheidsnet en idempotente ontlas) en `observe(host, onState)` (geïntegreerde monitoring van uitsnit-sigbaarheid, bladsyverborging, skaal en verminderde dinamiese effek)
- `scope.js`: Voer 'n eerste-in-eerste-uit bron-omgewing-fabriek uit, keer `[own, slot, dispose, guard]` terug, hanteer outomaties asinkrone inisiasie-faalslae-terugskepping, vervrystelling van veranderlike enkele bron-sloot en onmiddellike vernietiging van nuwe bronne na ontlas
- `loop.js`: Voer dryfsiklus en die konstantes `READY`, `SKIP`, `STOP`, `NEXT` uit, bestuur outomaties `requestAnimationFrame`, ligterslaap-timer-wekker, verminderde dinamiese effek-pauze (kan deur `pause_reduced` uitdruklik afgeskakel word) en gereedheidstoestand-wisselings
- `point.js`: Voer `pointHost`, `pointDoc`, `ndcOf` en `pointNdc` uit, hergebruik op `dom/point.js`-basis globale wysers-gebeurtenisse, verenig per raam in 'n enkele uitleg-lesing en hanteer outomaties fokusverlies, vertrek en uitsnit-veranderinge-herstel
- `gpu.js`: Voer `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (outomatiese tekstuurvernietiging by laaifoute), `canvasRelease` (nulmaking van tydelike 2D-vasleskaak om WebKit vinnige herwinniging te bevorder), `pixelScale`, `dirtySync`, `canvasSize` en `contextInit` uit
- `pipeline.js`: eksporteer `ADDITIVE`, `solidPipeline` (meervoudige steekproef-dieptepyplyn), `flatPipeline` (ongebufferde enkelsteekproef-vlakpyplyn) en `quadPipeline` (enkelsteekproef-deeltjie/volsskerm-driehoekstrook-pyplyn)
- `solid.js`: Kapsuleer 'n enkele indeksrooster (gecombineer in 'n enkele `GPUBuffer`) en 'n meervoudige-steekproef-rendertekenale met 'n enkele uniforme-blok, verseker binne-in deur `scope.js` inisiasie-terugskepping en idempotente vrystelling, keer `[draw, stop, drop]` terug
- `target.js`: Bestuur hergebruikbare meervoudige-steekproef kleur/diepte-aanhegsels, outomatiese vrystelling en heropbou by vlakfase-of-dimensionverandering, outomatiese terugskepping van reeds geboude aanhegsels by toewysingsfoute
- Noodek-skermsel en bladsy-ontlaas gekombineerde luisterner `onDetach`, `onLeave` sien `detach.js` in [dom](../../../dom/i18n/af/README.md)

## Geometrie en paaie (`geo/`)

- `geo/strip.js`: Voeg driehoeksbande aan deur entiteits-driehoeke, omseil die Safari-probleem waar `0xffff`-herbegin-indeks die hele tekenwerk wees
- `geo/svgPath.js`: Voer `strokePath`, `tracePath`, `contourSpans` en `extrudeRibs` uit, vir 3D-raamwerk-oorleglae se konteer-omtrek en ekstrusie-verbindings hergebruik
- `geo/pen.js`: Voer 16×16 sesientatry pen-ordening-ptybaanprojectie en aangrensende slag-oorvleug-intervaal-berekening `writingSpan(from, to)` uit

## Ontwerp en skaduerfragmente (`draft/`)

- `draft/_.js`: Voer outomaties die gedeelde ontwerptyd `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, gedeelde ekstrusiekurwes (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), vloeistof-oppervlak-rippe (`MENISCUS`), sub-piksel-skuinge (`HATCH`), dun-skil-laag-kleur (`SPACER`), omtrekkering (`PEN`), analitiese lynsegmente (`SEGMENT`), kruis-koordeenasse (`AXES`), ingenieursrooster (`GRID`), vloeistof-opvul (`LIQUID_FILL`), kontak-saduurskadu (`CONTACT_SHADOW`) en aanpassende smalle afloop (`SEAM_FADE`) uit
- `draft/stack.js`: Voer die puur berekening-oppakfunksie `stackPress` uit, bereken per bo-na-onder-ordening `[lower, upper, cap, impact]` nette-afstand en demping-kontak-impak, vir 3D-embleem en teks-pressuur hergebruik
- `draft/letter.js`: Gedeelde lettermerk- en 3D-tekstuur-parameter-verskuiwings (`YAW` tot `PALETTE`), `paramsMake()`, `wordTheme()` en `themeApply()`, asook golf-, fokus- en verskikte konstantes
- `draft/enamel.js`: Voer gedeelde letterkleur, profiel-lyne en opwaartse WGSL-fragmente uit, vir [3D-lettermerk](../../../Word3d/i18n/af/README.md) en [3D-tekstuur](../../../Text3d/i18n/af/README.md) hergebruik
- `draft/wgsl.js`: Voer gedeelde skaduerfragmente `ROTATE` en `BAND` uit
- Animasievoortgang, boogmaatekonstantes en volgfunksies word in [ease](../../../ease/i18n/zh/README.md) aangegee en word soos benodig uit `../ease/_.js` geïmport
