# Canvas 3D et image de secours statique

Par défaut, WebGPU est lancé directement, sans afficher d'image de substitution ni définir de délai d'attente. Uniquement en cas de réduction des animations, d'indisponibilité de WebGPU, d'échec d'initialisation ou de dessin, ou de perte du périphérique, le JS monte dynamiquement `<img class="StageFallback">`, automatiquement retiré après la restauration de la première image.

```html
<div class="Stage3d Mark" aria-hidden="true"><canvas></canvas></div>
```

```stylus
.Mark
  width 160px

  &>canvas
    inset 0
    width 100%
    height 100%
```

```js
import logo_url from './res/logo.svg'

const unmount = Stage3d(host, poseMake, render, animate, companion, logo_url)
```

- `fallback_url` : l'adresse statique du SVG de secours introduite via `import` JS. Le CSS n'utilise plus `::before` ni `--stage-image`.

- `poseMake()` : crée l'état d'animation de cette instance.
- `render(device, canvas, pose)` : renvoie de façon asynchrone `[draw, stop, drop]`. Quand il est impossible de soumettre une image, `draw(force, rect)` renvoie `false` ; `drop()` permet de libérer les accessoires de rendu temporaires pendant la période d'inactivité.
- `animate(host, pose, frame, hide, connect)` : lie la boucle de pilotage et les entrées, puis renvoie une fonction de nettoyage. Quand `frame(force, rect, idle)` renvoie une valeur fausse, le cadre courant renvoie `SKIP` ; un cadre inactif renvoie `STOP` ; `hide?.()` permet une réinitialisation synchrone lors de la sortie de la zone visible, de la mise en cache de la page ou de l'atténuation des effets dynamiques.
- `companion` : canvas d'accompagnement facultatif (par exemple [lettrage 3D](../../../Word3d/i18n/zh/README.md)) ; reçoit `(device, host, pose)` et renvoie `[sync, release, reset, connect, rest]` (les deux derniers éléments sont optionnels). En cas d'échec du canvas d'accompagnement, le canvas principal continue de fonctionner.
- Lors du premier montage, si l'atténuation des effets dynamiques est active, le composant ne demande pas de dispositif ; l'initialisation a lieu uniquement après le rétablissement des effets dynamiques. En cas de dispositif indisponible, d'échec d'initialisation, d'exception de dessin ou de perte du dispositif, l'image statique est conservée ; aucun nouvel essai n'est déclenché automatiquement.
- Renvoie une fonction de démontage idempotente `unmount()` ; un démontage en cours d'initialisation asynchrone ne relance pas la boucle.

## Chargement du scénario à la demande

Dans la vue d'accueil, importez `lazyStage` depuis `Stage3d/lazy.js`. Placez les imports du dessinateur, de la grille et des shaders dans le module de scénario. La fonction de montage exportée par défaut reçoit un conteneur et renvoie une fonction de désinstallation. La vue importe à l'avance les styles de mise en page statiques.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Lorsque le navigateur ne fournit pas WebGPU ou que l'utilisateur a activé la réduction des effets dynamiques, seule l'image de secours est affichée. Une fois les effets dynamiques rétablis, le chargement du scénario commence. En cas d'échec de l'import, l'image de secours est conservée ; un import terminé après la désinstallation ne déclenche pas l'animation.
