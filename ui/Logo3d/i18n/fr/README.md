# Logo 3D de la page d'accueil

Prend en charge le tracé de contours en plan, les coupes en oblique, l'injection de couleur liquide en céramique à couches, l'extrusion de maillage 3D et l'injection de couleur liquide sur la face principale, ainsi que le logo 3D avec entrée en biais, survol à rebond et rejeu au clic. Bascule entre l'image statique et le canvas via [Stage3d](../../../Stage3d/i18n/zh/README.md), rendu WebGPU piloté par [wgpu](../../../wgpu/i18n/zh/README.md) ; le SVG intégré est affiché lorsque l'appareil n'est pas disponible ou que les effets dynamiques réduits sont activés.

Le conteneur doit déclarer à la fois `Stage3d` et `Logo3d`, le canevas étant le premier élément enfant, sa largeur étant spécifiée par style. Le SVG de secours est transmis à [Stage3d](../../../Stage3d/i18n/zh/README.md) via une `import` JS, et n'est monté que si les animations sont réduites, que WebGPU est indisponible ou en cas d'erreur.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Optionnel : pilote synchronisé du logotype 3D
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)` : `host` est le conteneur portant le canvas, `companion` est un composant accompagnant facultatif (par ex. [logotype 3D](../../../Word3d/i18n/zh/README.md)).
- Lors de la transmission synchronisée du logotype, le titre principal et le descriptif démarrent leur tracé simultanément, la ligne de base creuse s'allongeant au fil de l'écriture. Le calque de base hachure sur place, puis on soulève le support intermédiaire plus bas et le squelette supérieur creux plus haut, sans hachures, avant une injection décalée et une chute retour sur le calque de base. Cliquez sur l'icône pour rejouer. La durée totale du texte se règle dans `TITLE_DRAW` du [planning d'animation](../../js/timing.js), sans modifier la vitesse d'arrivée de l'icône.
- Renvoie une fonction de démontage idempotente `unmount()` ; une fois appelée, elle arrête la boucle, désattache les pointeurs et libère les ressources GPU.
