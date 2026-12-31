# Ligte WebGPU-runtimeprimitives

Ligte WebGPU-runtimeprimitiewe vir WebC 3D-aktiewe. Puur JS-modules, sonder stiele of demonstrasies, ondersteun direkste inskorting per lêer en tree-shaking. Die katalogus is volgens verantwoordelikheid in drie lae verdeel: kernruntime op die wortellaag, `geo/` vir geometrie en paaie, `draft/` vir ontwerp, palet en skaduerfragmente.

## Kernruntime (wortellaag)

- `_.js`: Voer `mount(host, init)` uit (bestuur aanpassers, toestelle, toestelverlies, asinkrone lewensblywendheid, `onLeave`-veiligheidsnet en idempotente ontlas) en `observe(host, onState)` (geïntegreerde monitoring van uitsnit-sigbaarheid, bladsyverborging, skaal en verminderde dinamiese effek)
- `scope.js`: Voer 'n eerste-in-eerste-uit bron-omgewing-fabriek uit, keer `[own, slot, dispose, guard]` terug, hanteer outomaties asinkrone inisiasie-faalslae-terugskepping, vervrystelling van veranderlike enkele bron-sloot en onmiddellike vernietiging van nuwe bronne na ontlas
- `loop.js`: Voer dryfsiklus en die konstantes `READY`, `SKIP`, `STOP`, `NEXT` uit, bestuur outomaties `requestAnimationFrame`, ligterslaap-timer-wekker, verminderde dinamiese effek-pauze (kan deur `pause_reduced` uitdruklik afgeskakel word) en gereedheidstoestand-wisselings
- `point.js`: Voer `pointHost`, `pointDoc`, `ndcOf` en `pointNdc` uit, hergebruik op `dom/point.js`-basis globale wysers-gebeurtenisse, verenig per raam in 'n enkele uitleg-lesing en hanteer outomaties fokusverlies, vertrek en uitsnit-veranderinge-herstel
- `gpu.js`: voer `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (ken slegs geheue toe wanneer 'n byteaantal oorgedra word; laai data terselfdertyd op wanneer data oorgedra word), `frameMake` (deel uniforme wat aan binding 0 gekoppel is en dien alles in een opdrag in), `attachMake`, `textureMake` (vernietig die tekstuur outomaties indien oplaai misluk), `canvasRelease` (stel die tydelike tweedimensionele kanvas na nul om WebKit aan te spoor om dit betyds vry te stel), `pixelScale`, `dirtySync`, `canvasSize` en `contextInit`
- `pipeline.js`: voer `ADDITIVE`, `solidPipeline` ('n meervoudige-monsteringsdieptepyplyn), `flatPipeline` ('n buffervrye enkel-monsteringsvlakpyplyn) en `quadPipeline` ('n enkel-monsteringsdeeltjie-/vol-skerm-driehoekbandpyplyn; vir ondeursigtige uitvoer, dra `false` oor om menging uit te skakel)
- `solid.js`: Kapsuleer 'n enkele indeksrooster (gecombineer in 'n enkele `GPUBuffer`) en 'n meervoudige-steekproef-rendertekenale met 'n enkele uniforme-blok, verseker binne-in deur `scope.js` inisiasie-terugskepping en idempotente vrystelling, keer `[draw, stop, drop]` terug
- `target.js`: gebruik `flatTarget` vir suiwer tweedimensionele kanvas en ken geen diepte-aanhegting toe nie. Beheer herbruikbare kleur- en diepte-aanhegtings vir driedimensionele kanvas; by enkel-monstering skryf dit direk na die kanvas en ken slegs 'n diepte-aanhegting toe. Wanneer dit na die vlakfase oorgaan of die afmetings verander, stel dit outomaties vry en bou dit weer op. Indien toewysing misluk, rol dit reeds geskepte aanhegtings outomaties terug
- Noodek-skermsel en bladsy-ontlaas gekombineerde luisterner `onDetach`, `onLeave` sien `detach.js` in [dom](../../../dom/i18n/af/README.md)

## Geometrie en paaie (`geo/`)

- `geo/strip.js`: Voeg driehoeksbande aan deur entiteits-driehoeke, omseil die Safari-probleem waar `0xffff`-herbegin-indeks die hele tekenwerk wees
- `geo/svgPath.js`: Voer `strokePath`, `tracePath`, `contourSpans` en `extrudeRibs` uit, vir 3D-raamwerk-oorleglae se konteer-omtrek en ekstrusie-verbindings hergebruik
- `geo/pen.js`: Voer 16×16 sesientatry pen-ordening-ptybaanprojectie en aangrensende slag-oorvleug-intervaal-berekening `writingSpan(from, to)` uit

## Ontwerp en skaduerfragmente (`draft/`)

- `draft/_.js`: Voer eenvormig die gedeelde teken-dure `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, gedeelde ekstrusiekrommes (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), vloeistofoppervlak-rimpels (`MENISCUS`), subpixel-skuinsstrepe (`HATCH`), dun tussenlaag-berading (`SPACER`), omlyning (`PEN`), ontledingslynstukke (`SEGMENT`), kruis-koördinaatasse (`AXES`), ingenieursrooster (`GRID`), vloeistofvulling (`LIQUID_FILL`), kontakskaduwee (`CONTACT_SHADOW`) en stywe smal-rand-oorgang (`SEAM_FADE`) uit
- `draft/stack.js`: Voer die puur berekening-oppakfunksie `stackPress` uit, bereken per bo-na-onder-ordening `[lower, upper, cap, impact]` nette-afstand en demping-kontak-impak, vir 3D-embleem en teks-pressuur hergebruik
- `draft/letter.js`: Gedeelde lettermerk- en 3D-tekstuur-parameter-verskuiwings (`YAW` tot `PALETTE`), `paramsMake()`, `wordTheme()` en `themeApply()`, asook golf-, fokus- en verskikte konstantes
- `draft/enamel.js`: Voer gedeelde letterkleur, profiel-lyne en opwaartse WGSL-fragmente uit, vir [3D-lettermerk](../../../Word3d/i18n/af/README.md) en [3D-tekstuur](../../../Text3d/i18n/af/README.md) hergebruik
- `draft/wgsl.js`: Voer gedeelde skaduerfragmente `ROTATE` en `BAND` uit
- Animasievoortgang, boogmaatekonstantes en volgfunksies word in [ease](../../../ease/i18n/zh/README.md) aangegee en word soos benodig uit `../ease/_.js` geïmport
