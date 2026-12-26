# Primitives légères du runtime WebGPU

Primitives de runtime WebGPU légères destinées aux assets 3D WebC. Modules JS purs, sans styles ni démos, compatibles avec l'importation fichier par fichier et le tree-shaking. L'arborescence est organisée en trois couches par responsabilité : runtime principal à la racine, `geo/` géométrie et tracés, `draft/` dessin technique, palettes et fragments de shader。

## Runtime principal (couche racine)

- `_.js` : exporte `mount(host, init)` (gestion des adaptateurs, de la device, de la perte de device, du maintien d'activité asynchrone, du filet de sécurité `onLeave` et de l'arrêt idempotent) et `observe(host, onState)` (écoute unifiée de la visibilité du viewport, de la mise en arrière-plan de la page, du zoom et du mouvement réduit)
- `scope.js` : fabrique de portée de ressources en pile (LIFO) qui renvoie `[own, slot, dispose, guard]`, gère uniformément le rollback en cas d'échec d'initialisation asynchrone, le remplacement libéré de slots de ressources mutables et la destruction immédiate de nouvelles ressources après un arrêt
- `loop.js` : exporte la boucle de pilotage et les constantes `READY`, `SKIP`, `STOP`, `NEXT`, gère uniformément `requestAnimationFrame`, le réveil du minuteur en veille, la pause sur mouvement réduit (désactivation explicite possible via `pause_reduced`) et le basculement d'état de préparation
- `point.js` : exporte `pointHost`, `pointDoc`, `ndcOf` et `pointNdc`, basé sur `dom/point.js` pour réutiliser les événements de pointeur globaux, fusionne chaque frame en une seule lecture de mise en page et gère uniformément la réinitialisation lors de la perte de focus, du départ et des changements de viewport
- `gpu.js` : exporte `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (destruction automatique de la texture en cas d'échec d'upload), `canvasRelease` (mise à zéro du canvas 2D temporaire pour favoriser la réclamation rapide par WebKit), `pixelScale`, `dirtySync`, `canvasSize` et `contextInit`
- `pipeline.js` : exporte `ADDITIVE`, `solidPipeline` (pipeline de profondeur multisampless), `flatPipeline` (pipeline planaire monosampless non tamponné) et `quadPipeline` (pipeline de bande triangulaire monosampless pour particules / plein écran)
- `solid.js` : encapsule un canal de rendu multisample avec buffer d'indices unique (fusionné en un seul `GPUBuffer`) et bloc de uniforms unique, garantit en interne le rollback d'initialisation et la libération idempotente via `scope.js`, renvoie `[draw, stop, drop]`
- `target.js` : gère des attachements de couleur/profondeur multisamples réutilisables, libération et reconstruction automatiques à l'entrée en phase planaire ou lors d'un changement de dimension, rollback automatique des attachements déjà créés en cas d'échec d'allocation
- Écoute combinée du détachement hors écran et du déchargement de page `onDetach`, `onLeave`, voir `detach.js` dans [dom](../../../dom/i18n/zh/README.md)

## Géométrie et tracés (`geo/`)

- `geo/strip.js` : assemblage de bandes triangulaires par triangles dégénérés, contourne le problème de Safari qui abandonne l'intégralité du tracé en rencontrant un index de redémarrage `0xffff`
- `geo/svgPath.js` : exporte `strokePath`, `tracePath`, `contourSpans` et `extrudeRibs`, réutilisés par la superposition de maillage 3D pour le tracé de contours et les liens d'extrusion
- `geo/pen.js` : exporte la projection de trajectoires de pinceau 16×16 en hexadécimal et le calcul d'intervalles de chevauchement entre traits adjacents `writingSpan(from, to)`

## Dessin technique et fragments de shader (`draft/`)

- `draft/_.js` : exporte de manière unifiée la durée de tracé partagée `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, la courbe d'extrusion partagée (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), les ondes de surface liquide (`MENISCUS`), le hachage subpixel (`HATCH`), le coloriage des intercalaires minces (`SPACER`), le tracé de contour (`PEN`), les segments d'analyse (`SEGMENT`), les axes en croix (`AXES`), la grille technique (`GRID`), le remplissage de surface liquide (`LIQUID_FILL`), l'ombre de contact (`CONTACT_SHADOW`) et le raccord étroit de jointure (`SEAM_FADE`)
- `draft/stack.js` : exporte la fonction de calcul pure `stackPress`, qui détermine dans l'ordre de haut en bas les `[lower, upper, cap, impact]` espacements nets et impacts de contact amortis, réutilisée par les logos 3D et le lettrage en relief
- `draft/letter.js` : décalages de paramètres unifiés pour les logotypes et les lettres en relief (`YAW` à `PALETTE`), `paramsMake()`, `wordTheme()` et `themeApply()`, ainsi que les constantes d'onde, de focus et de décalage dégressif
- `draft/enamel.js` : exporte les fragments WGSL partagés de coloriage de surface, de lignes de section et de soulèvement, réutilisés par [Logotype 3D](../../../Word3d/i18n/zh/README.md) et [Lettres 3D](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js` : exporte les fragments de shader partagés `ROTATE` et `BAND`
- La progression d'animation, les constantes en radians et la fonction de suivi figurent dans [ease](../../../ease/i18n/zh/README.md) ; importez depuis `../ease/_.js` selon les besoins
