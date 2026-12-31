# Primitive de runtime WebGPU ușoare

Primitive de runtime WebGPU ușoare pentru active 3D WebC. Module JS pure, fără stilizare și fără demo, suportă import direct pe fișier și optimizare tree-shaking. Directorul este împărțit pe trei niveluri în funcție de responsabilități: runtime-ul de nucleu pe nivel radical, `geo/` geometrie și trasee, `draft/` desenare, paletă de culori și fragmente de shader.

## Runtime de nucleu (nivel radical)

- `_.js`: exportă `mount(host, init)` (administrează adaptorul, dispozitivul, pierderea dispozitivului, keep-alive asincron, `onLeave` ca plasă de siguranță și degajare idempotentă) și `observe(host, onState)` (ascultare unificată a vizibilității viewport-ului, ascunderea paginii, scalării și efectelor cu mișcare redusă)
- `scope.js`: exportă o fabrică de scope de resurse LIFO, returnează `[own, slot, dispose, guard]`, gestionează unificat rularea în spate la eșecul inițializării asincrone, înlocuirea și eliberarea slotului de resursă unică variabilă și distrugerea imediată a resurselor noi după degajare
- `loop.js`: exportă bucla de conducere și constantele `READY`, `SKIP`, `STOP`, `NEXT`, gestionează unificat `requestAnimationFrame`, trezirea temporizatorului dormant, pauza efectelor cu mișcare redusă (poate fi dezactivată explicit prin `pause_reduced`) și comutarea stării de pregătire
- `point.js`: exportă `pointHost`, `pointDoc`, `ndcOf` și `pointNdc`, bazat pe `dom/point.js` pentru reutilizarea evenimentelor globale de pointer, fuzionează în fiecare cadru într-o singură lectură de layout și gestionează unificat pierderea focusului, plecare și resetare la schimbarea viewport-ului
- `gpu.js`: exportă `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (când se trece numărul de octeți, alocază doar; când se trec datele, le încarcă simultan), `frameMake` (uniform partajat pe legătura 0 cu trimitere unică), `attachMake`, `textureMake` (la eșecul încărcării, distruge automat textura), `canvasRelease` (pune la zero canvasul bidimensional temporar pentru a induce WebKit la colectare promptă), `pixelScale`, `dirtySync`, `canvasSize` și `contextInit`
- `pipeline.js`: exportă `ADDITIVE`, `solidPipeline` (pipeline de adâncime cu esantionare multiplă), `flatPipeline` (pipeline planar nebufferizat, esantionare unică) și `quadPipeline` (pipeline cu benzi de triunghiuri pentru particule/pe toată ecranul, esantionare unică; la ieșire opacă se trece `false` pentru a dezactiva amestecarea)
- `solid.js`: encapsulează un canal de randare multisample cu un singur mesh indexat (fuzionat într-un singur `GPUBuffer`) și un singur bloc uniform, intern prin `scope.js` garantează rularea în spate la inițializare și eliberarea idempotentă, returnează `[draw, stop, drop]`
- `target.js`: Canvasul bidimensional pur folosește `flatTarget`, fără alocare a atașamentului de adâncime. Canvasul tridimensional gestionează atașamente de culoare și de adâncime reutilizabile; la esantionare unică scrie direct în canvas și alocă doar atașamentul de adâncime; la intrarea în faza plană sau la modificarea dimensiunii, eliberează și reconstruiește automat; la eșecul alocării, anulează automat atașamentele deja create
- Ascultare combinată a detașării nodului de pe ecran și a descărcării paginii: `onDetach`, `onLeave` — vezi `detach.js` din [dom](../../../dom/i18n/zh/README.md)

## Geometrie și trasee (`geo/`)

- `geo/strip.js`: fuzionează benzi de triunghiuri prin triunghiuri degenerate, evitând problema din Safari când indicele de repornire `0xffff` ar elimina întreaga desenare
- `geo/svgPath.js`: exportă `strokePath`, `tracePath`, `contourSpans` și `extrudeRibs`, pentru a fi reutilizate de stratul de suprapunere wireframe 3D pentru contur și linii de extrudare
- `geo/pen.js`: exportă proiecția căilor de ordine de picturi pe grilă hexagonală 16×16 și calculul intervalului de suprapunere a picturilor adiacente `writingSpan(from, to)`

## Desenare și fragmente de shader (`draft/`)

- `draft/_.js`: Exportă în mod unificat durata de desenare comună `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, curbele comune de extrudare (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), ondulația meniscului (`MENISCUS`), linii oblice subpixel (`HATCH`), colorarea stratului subțire de distanțare (`SPACER`), conturul (`PEN`), segmentele de analiză (`SEGMENT`), axele de coordonate încrucișate (`AXES`), grila tehnică (`GRID`), umplerea lichidului (`LIQUID_FILL`), umbra de contact (`CONTACT_SHADOW`) și estomparea marginii înguste de îmbinare (`SEAM_FADE`).
- `draft/stack.js`: exportă funcția pur de calcul pentru suprapunere `stackPress`, care calculează în ordinea de la sus la jos distanța netă `[lower, upper, cap, impact]` și impactul de contact amortizat, pentru a fi reutilizată de emblemele 3D și presarea textului
- `draft/letter.js`: unifică deplasările de parametri pentru logotipuri și text 3D (`YAW` până la `PALETTE`), `paramsMake()`, `wordTheme()` și `themeApply()`, precum și constantele de undă, focalizare și defazare
- `draft/enamel.js`: exportă fragmentele WGSL partajate pentru colorare de fațetă, linii de secțiune și ridicare, pentru a fi reutilizate de [logotip 3D](../../../Word3d/i18n/zh/README.md) și [text 3D](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: exportă fragmentele de shader partajate `ROTATE` și `BAND`
- Progresul animației, constantele în radiani și funcțiile de urmărire sunt prezentate în [ease](../../../ease/i18n/zh/README.md); importați-le la cerere din `../ease/_.js`
