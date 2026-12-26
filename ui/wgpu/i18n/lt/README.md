# Lengvi WebGPU runtime pirminiai vienetai

Šviesūs WebGPU runtime pirminiai vienetai, skirti WebC 3D turiniui. Gryni JS moduliai, be stilių ir demonstracijų, palaiko tiesioginį failų importavimą ir tree-shaking optimizaciją. Katalogas pagal atsakomybę padalintas į tris sluoksnius: šakninis sluoksnis – pagrindinis runtime, `geo/` – geometrija ir keliai, `draft/` – braižymas, spalvų paletės ir shaderių fragmentai.

## Pagrindinis runtime (šakninis sluoksnis)

- `_.js`: eksportuoja `mount(host, init)` (valdo adapterį, įrangą, įrangos praradimą, asinchroninį išlaikymą, `onLeave` saugos tinklą ir idempentinį atjungimą) ir `observe(host, onState)` (vieningai stebi vaizdo lauko matomumą, puslapio slėpimą, mastelio keitimą ir sumažintą dinamiką)
- `scope.js`: eksportuoja LIFO išteklių veikimo srities fabriką, grąžina `[own, slot, dispose, guard]`, vieningai tvarko asinchroninio inicializavimo nepavykimo atšaukimą, keičiamos vienos išteklių vietos pakeitimo atleidimą ir po atjungimo naujų išteklių iškart sunaikinimą
- `loop.js`: eksportuoja varomąjį ciklą ir `READY`, `SKIP`, `STOP`, `NEXT` konstantas, vieningai valdo `requestAnimationFrame`, miego laukiklių pabudimą, sumažintos dinamikos pauzę (aiškiai išjunginama per `pause_reduced`) ir paruošties būsenos perjungimą
- `point.js`: eksportuoja `pointHost`, `pointDoc`, `ndcOf` ir `pointNdc`, remdamasis `dom/point.js` perskaito globalius rodiklio įvykius, kiekviename kadre sumeiga į vieną išdėstymo skaitymą ir vieningai apdoroja fokusavimo praradimą, išėjimą bei vaizdo lauko pokyčių atstatymą
- `gpu.js`: eksportuoja `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (kėlimo nepavykus tekstūra automatiškai sunaikinama), `canvasRelease` (nulina laikiną 2D drobę, kad WebKit kuo greičiau ją atpalaiduotų), `pixelScale`, `dirtySync`, `canvasSize` ir `contextInit`
- `pipeline.js` eksportuoja `ADDITIVE`, `solidPipeline` (daugkartinės imties gilumo vamzdynas), `flatPipeline` (neapdengto vienkartinės imties plokščio vamzdynas) ir `quadPipeline` (vienkartinės imties dalelių / viso ekrano trikampių juostų vamzdynas)
- `solid.js`: supakuoja vieną indeksuotą tinklelį (suglaustytą į vieną `GPUBuffer`) ir vieno uniform bloko daugiameginiam renderio kanalo, viduje per `scope.js` užtikrina inicializavimo atšaukimą ir idempentinį atleidimą, grąžina `[draw, stop, drop]`
- `target.js`: valdo daugiameginiaiems pernaudojamiems spalvos/gilumos priedams, pereinant į plokščiąją fazę ar keičiant matmenis automatiškai atleidžia ir perkuria, skirstymo nepavykus automatiškai atšaukia jau sukurtus priedus
- Mazgo neekraninis vaizdavimas ir puslapio išėjimas – derinimas `onDetach`, `onLeave` – žr. [dom](../../../dom/i18n/zh/README.md) `detach.js`

## Geometrija ir keliai (`geo/`)

- `geo/strip.js`: per degeneruojančius trikampius sujungia trikampių juostas, apeina Safari klaidą, kai susidūrus su `0xffff` indeksų paleidimo žymeniu visa piešimo operacija atmetama
- `geo/svgPath.js`: eksportuoja `strokePath`, `tracePath`, `contourSpans` ir `extrudeRibs`, 3D vielės rėmo persidengimui kontūrų piešimui ir išspaudimo linijoms persinaudoti
- `geo/pen.js`: eksportuoja 16×16 šeškaitės brūkšnių tvarkos kelio projekciją ir gretimų brūkšnių persidengimo intervalų skaičiavimą `writingSpan(from, to)`

## Braižymas ir shaderių fragmentai (`draft/`)

- `draft/_.js`: vieningai eksportuoja bendrą braižymo trukmę `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, bendrą išspaudimo kreivę (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), skysčio paviršiaus bangas (`MENISCUS`), subpikselinejose įstrižaines (`HATCH`), plono tarpinio sluoksnio atspalvį (`SPACER`), kontūrą (`PEN`), analitines atkarpas (`SEGMENT`), kryžmines ašis (`AXES`), inžinerinį tinklelį (`GRID`), skysčio pildymą (`LIQUID_FILL`), kontakto šešėlį (`CONTACT_SHADOW`) ir siūlės siaurą užbaigimą (`SEAM_FADE`)
- `draft/stack.js`: eksportuoja gryną skaičiavimo funkciją `stackPress`, nuo viršaus žemyn skaičiuoja `[lower, upper, cap, impact]` gryną tarpą ir slopintą kontaktinį smūgį, 3D emblemoms ir raidų spaudai persinaudoti
- `draft/letter.js`: vieningai atkeltų raidžių ir erdvinių raidžių parametro nuokrypius (`YAW` iki `PALETTE`), `paramsMake()`, `wordTheme()` ir `themeApply()`, bei bangų, fokuso ir fasinio poslinkio konstantas
- `draft/enamel.js`: eksportuoja bendrą raidžių atspalvį, pjūvio liniją ir pakėlimo WGSL fragmentus, [erdviniams raidžių ženklams](../../../Word3d/i18n/zh/README.md) ir [erdviniams raidėms](../../../Text3d/i18n/zh/README.md) persinaudoti
- `draft/wgsl.js`: eksportuoja bendrus shaderių fragmentus `ROTATE` ir `BAND`
- Animacijos progreso, radianų konstantos ir sekimo funkcijos – [ease](../../../ease/i18n/zh/README.md); importuojamos iš `../ease/_.js` pagal poreikį
