# Primitives légères du runtime WebGPU

Primitives de runtime WebGPU légères destinées aux assets 3D WebC. Modules JS purs, sans styles ni démos, compatibles avec l'importation fichier par fichier et le tree-shaking. L'arborescence est organisée en trois couches par responsabilité : runtime principal à la racine, `geo/` géométrie et tracés, `draft/` dessin technique, palettes et fragments de shader。

## Runtime principal (couche racine)

- `_.js` : exporte `mount(host, init)` (gestion des adaptateurs, de la device, de la perte de device, du maintien d'activité asynchrone, du filet de sécurité `onLeave` et de l'arrêt idempotent) et `observe(host, onState)` (écoute unifiée de la visibilité du viewport, de la mise en arrière-plan de la page, du zoom et du mouvement réduit)
- `scope.js` : fabrique de portée de ressources en pile (LIFO) qui renvoie `[own, slot, dispose, guard]`, gère uniformément le rollback en cas d'échec d'initialisation asynchrone, le remplacement libéré de slots de ressources mutables et la destruction immédiate de nouvelles ressources après un arrêt
- `loop.js` : exporte la boucle de pilotage et les constantes `READY`, `SKIP`, `STOP`, `NEXT`, gère uniformément `requestAnimationFrame`, le réveil du minuteur en veille, la pause sur mouvement réduit (désactivation explicite possible via `pause_reduced`) et le basculement d'état de préparation
- `point.js` : exporte `pointHost`, `pointDoc`, `ndcOf` et `pointNdc`, basé sur `dom/point.js` pour réutiliser les événements de pointeur globaux, fusionne chaque frame en une seule lecture de mise en page et gère uniformément la réinitialisation lors de la perte de focus, du départ et des changements de viewport
- `gpu.js` : exporte `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (n'alloue que l'espace si un nombre d'octets est passé, téléverse simultanément si des données sont passées), `frameMake` (uniforms partagés liés à 0 et soumission unique), `attachMake`, `textureMake` (destruction automatique de la texture en cas d'échec du téléversement), `canvasRelease` (remise à zéro du canvas 2D temporaire afin de permettre à WebKit de libérer la mémoire à temps), `pixelScale`, `dirtySync`, `canvasSize` et `contextInit`
- `pipeline.js` : exporte `ADDITIVE`, `solidPipeline` (pipeline de profondeur multi-échantillonné), `flatPipeline` (pipeline planaire mono-échantillonné sans tampon) et `quadPipeline` (pipeline de bandes de triangles plein écran / particules mono-échantillonné, passer false en sortie opaque pour désactiver le mélange)
- `solid.js` : encapsule un canal de rendu multisample avec buffer d'indices unique (fusionné en un seul `GPUBuffer`) et bloc de uniforms unique, garantit en interne le rollback d'initialisation et la libération idempotente via `scope.js`, renvoie `[draw, stop, drop]`
- `target.js` : le canvas 2D pur utilise `flatTarget`, sans allocation d'annexe de profondeur. Le canvas 3D gère des annexes de couleur et de profondeur réutilisables ; en mono-échantillon, l'écriture est directe sur le canvas avec allocation uniquement de l'annexe de profondeur, libération et reconstruction automatiques au passage en phase planaire ou en cas de changement de dimensions, et annulation automatique des annexes déjà créées en cas d'échec d'allocation
- Écoute combinée du détachement hors écran et du déchargement de page `onDetach`, `onLeave`, voir `detach.js` dans [dom](../../../dom/i18n/zh/README.md)

## Géométrie et tracés (`geo/`)

- `geo/strip.js` : assemblage de bandes triangulaires par triangles dégénérés, contourne le problème de Safari qui abandonne l'intégralité du tracé en rencontrant un index de redémarrage `0xffff`
- `geo/svgPath.js` : exporte `strokePath`, `tracePath`, `contourSpans` et `extrudeRibs`, réutilisés par la superposition de maillage 3D pour le tracé de contours et les liens d'extrusion
- `geo/pen.js` : exporte la projection de trajectoires de pinceau 16×16 en hexadécimal et le calcul d'intervalles de chevauchement entre traits adjacents `writingSpan(from, to)`

## Dessin technique et fragments de shader (`draft/`)

- `draft/_.js` : exporte de manière unifiée les durées de dessin partagées `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, les courbes d'extrusion partagées (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), les ondulations de surface (`MENISCUS`), les hachures sous-pixel (`HATCH`), le coloriage des intercalaires fins (`SPACER`), le contour (`PEN`), les segments d'analyse (`SEGMENT`), les axes croisés (`AXES`), la grille technique (`GRID`), le remplissage du liquide (`LIQUID_FILL`), les ombres de contact (`CONTACT_SHADOW`) et le fondu du joint étroit (`SEAM_FADE`)
- `draft/stack.js` : exporte la fonction de calcul pure `stackPress`, qui détermine dans l'ordre de haut en bas les `[lower, upper, cap, impact]` espacements nets et impacts de contact amortis, réutilisée par les logos 3D et le lettrage en relief
- `draft/letter.js` : décalages de paramètres unifiés pour les logotypes et les lettres en relief (`YAW` à `PALETTE`), `paramsMake()`, `wordTheme()` et `themeApply()`, ainsi que les constantes d'onde, de focus et de décalage dégressif
- `draft/enamel.js` : exporte les fragments WGSL partagés de coloriage de surface, de lignes de section et de soulèvement, réutilisés par [Logotype 3D](../../../Word3d/i18n/zh/README.md) et [Lettres 3D](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js` : exporte les fragments de shader partagés `ROTATE` et `BAND`
- La progression d'animation, les constantes en radians et la fonction de suivi figurent dans [ease](../../../ease/i18n/zh/README.md) ; importez depuis `../ease/_.js` selon les besoins
