# Lengvi WebGPU runtime pirminiai vienetai

Šviesūs WebGPU runtime pirminiai vienetai, skirti WebC 3D turiniui. Gryni JS moduliai, be stilių ir demonstracijų, palaiko tiesioginį failų importavimą ir tree-shaking optimizaciją. Katalogas pagal atsakomybę padalintas į tris sluoksnius: šakninis sluoksnis – pagrindinis runtime, `geo/` – geometrija ir keliai, `draft/` – braižymas, spalvų paletės ir shaderių fragmentai.

## Pagrindinis runtime (šakninis sluoksnis)

- `_.js`: eksportuoja `mount(host, init)` (valdo adapterį, įrangą, įrangos praradimą, asinchroninį išlaikymą, `onLeave` saugos tinklą ir idempentinį atjungimą) ir `observe(host, onState)` (vieningai stebi vaizdo lauko matomumą, puslapio slėpimą, mastelio keitimą ir sumažintą dinamiką)
- `scope.js`: eksportuoja LIFO išteklių veikimo srities fabriką, grąžina `[own, slot, dispose, guard]`, vieningai tvarko asinchroninio inicializavimo nepavykimo atšaukimą, keičiamos vienos išteklių vietos pakeitimo atleidimą ir po atjungimo naujų išteklių iškart sunaikinimą
- `loop.js`: eksportuoja varomąjį ciklą ir `READY`, `SKIP`, `STOP`, `NEXT` konstantas, vieningai valdo `requestAnimationFrame`, miego laukiklių pabudimą, sumažintos dinamikos pauzę (aiškiai išjunginama per `pause_reduced`) ir paruošties būsenos perjungimą
- `point.js`: eksportuoja `pointHost`, `pointDoc`, `ndcOf` ir `pointNdc`, remdamasis `dom/point.js` perskaito globalius rodiklio įvykius, kiekviename kadre sumeiga į vieną išdėstymo skaitymą ir vieningai apdoroja fokusavimo praradimą, išėjimą bei vaizdo lauko pokyčių atstatymą
- `gpu.js`: eksportuoja `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (nurodžius baitų skaičių – tik skiria atmintį, nurodžius duomenis – ir juos įkelia), `frameMake` (bendrinami 0 ryšio uniformai ir atliekamas vienas pateikimas), `attachMake`, `textureMake` (nepavykus įkelti, automatiškai sunaikinama tekstūra), `canvasRelease` (laikinoji 2D drobė nulinėja, kad WebKit galėtų laiku atkurti atmintį), `pixelScale`, `dirtySync`, `canvasSize` ir `contextInit`
- `pipeline.js`: eksportuoja `ADDITIVE`, `solidPipeline` (daugiakanalio ėmimo gylio konvejeris), `flatPipeline` (be buferio vieno ėmimo plokštumos konvejeris) ir `quadPipeline` (vieno ėmimo dalelių / viso ekrano trikampių juostos konvejeris; neskaidriai išvesties atveju perduodant false išjungiamas maišymas)
- `solid.js`: supakuoja vieną indeksuotą tinklelį (suglaustytą į vieną `GPUBuffer`) ir vieno uniform bloko daugiameginiam renderio kanalo, viduje per `scope.js` užtikrina inicializavimo atšaukimą ir idempentinį atleidimą, grąžina `[draw, stop, drop]`
- `target.js`: grynai 2D drobei naudojamas `flatTarget`, neskiriant gylio priedo. 3D drobė valdo pakartotinai naudojamus spalvos ir gylio priedus; vieno ėmimo atveju rašoma tiesiai į drobę, skiriamas tik gylio priedas; perėjus į plokštumos etapą arba pasikeitus dydžiui, priedai automatiškai atlaisvinami ir perkuriami; skyrimui nepavykus, automatiškai atšaukiami jau sukurti priedai
- Mazgo neekraninis vaizdavimas ir puslapio išėjimas – derinimas `onDetach`, `onLeave` – žr. [dom](../../../dom/i18n/zh/README.md) `detach.js`

## Geometrija ir keliai (`geo/`)

- `geo/strip.js`: per degeneruojančius trikampius sujungia trikampių juostas, apeina Safari klaidą, kai susidūrus su `0xffff` indeksų paleidimo žymeniu visa piešimo operacija atmetama
- `geo/svgPath.js`: eksportuoja `strokePath`, `tracePath`, `contourSpans` ir `extrudeRibs`, 3D vielės rėmo persidengimui kontūrų piešimui ir išspaudimo linijoms persinaudoti
- `geo/pen.js`: eksportuoja 16×16 šeškaitės brūkšnių tvarkos kelio projekciją ir gretimų brūkšnių persidengimo intervalų skaičiavimą `writingSpan(from, to)`

## Braižymas ir shaderių fragmentai (`draft/`)

- `draft/_.js`: vienodai eksportuoja bendrinamus piešimo trukmės parametrus `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, bendrąsias išstūmos kreives (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), skysčio paviršiaus bangavimą (`MENISCUS`), subpikselines juosteles (`HATCH`), plonų tarpiklių šešėliavimą (`SPACER`), kontūrus (`PEN`), analitines atkarpas (`SEGMENT`), kryžmines koordinačių ašis (`AXES`), inžinerinį tinklelį (`GRID`), skysčio paviršiaus užpildą (`LIQUID_FILL`), kontaktinius šešėlius (`CONTACT_SHADOW`) ir prisitaikančias siauras kraštines (`SEAM_FADE`)
- `draft/stack.js`: eksportuoja gryną skaičiavimo funkciją `stackPress`, nuo viršaus žemyn skaičiuoja `[lower, upper, cap, impact]` gryną tarpą ir slopintą kontaktinį smūgį, 3D emblemoms ir raidų spaudai persinaudoti
- `draft/letter.js`: vieningai atkeltų raidžių ir erdvinių raidžių parametro nuokrypius (`YAW` iki `PALETTE`), `paramsMake()`, `wordTheme()` ir `themeApply()`, bei bangų, fokuso ir fasinio poslinkio konstantas
- `draft/enamel.js`: eksportuoja bendrą raidžių atspalvį, pjūvio liniją ir pakėlimo WGSL fragmentus, [erdviniams raidžių ženklams](../../../Word3d/i18n/zh/README.md) ir [erdviniams raidėms](../../../Text3d/i18n/zh/README.md) persinaudoti
- `draft/wgsl.js`: eksportuoja bendrus shaderių fragmentus `ROTATE` ir `BAND`
- Animacijos progreso, radianų konstantos ir sekimo funkcijos – [ease](../../../ease/i18n/zh/README.md); importuojamos iš `../ease/_.js` pagal poreikį
