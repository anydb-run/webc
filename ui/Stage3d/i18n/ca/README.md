# Canvas tridimensional i imatge de reserva estàtica

Per defecte, s'inicia WebGPU directament, sense renderitzar cap imatge de marcador de posició ni establir cap espera de temps límit. Només en cas de reducció de moviment, WebGPU no disponible, fallada d'initialització o de dibuix, o pèrdua del dispositiu, JS munta dinàmicament un `<img class="StageFallback">`, que s'elimina automàticament quan es recuperi el primer marc.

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

- `fallback_url`: adreça d'un SVG estàtic de reserva, introduït mitjançant `import` de JS. CSS ja no utilitza `::before` ni `--stage-image`.

- `poseMake()`: crea l'estat d'animació d'aquesta instància.
- `render(device, canvas, pose)`: retorna de manera asíncrona `[draw, stop, drop]`. Quan no es pot presentar un fotograma, `draw(force, rect)` retorna `false`; `drop()` allibera les peces temporals de renderització durant períodes inactius.
- `animate(host, pose, frame, hide, connect)`: vincula el bucle de conducció i la entrada, i retorna una funció de neteja. Quan `frame(force, rect, idle)` retorna un valor fals, el fotograma actual retorna `SKIP`; els fotogrames en repòs retornen `STOP`; `hide?.()` es fa servir per fer una reinicialització síncrona en sortir de la vista, amagar la pàgina o reduir els efectes dinàmics.
- `companion`: llenç acompanyant opcional (per exemple, [logotip tridimensional](../../../Word3d/i18n/zh/README.md)); rep `(device, host, pose)` i retorna `[sync, release, reset, connect, rest]` (els dos últims elements són opcionals). Si falla el llenç acompanyant, el llenç principal continua executant-se.
- Al primer muntatge, si els efectes dinàmics reduïts estan activats, el component no sol·licita cap dispositiu; s'inicialitza un cop es restableixen els efectes dinàmics. Quan el dispositiu no està disponible, l'inicialització falla, es produeix un error de dibuix o es perd el dispositiu, es conserva la imatge estàtica i no es fa cap reintent automàtic.
- Retorna una funció idempotent de desmuntatge `unmount()`; fins i tot si es desmunta durant la inicialització asíncrona, el bucle no es torna a iniciar.

## Carregament de l'escenari sota demanda

A la vista de la pàgina d'inici, importeu `lazyStage` des de `Stage3d/lazy.js`. Col·loqueu les importacions del renderitzador, la malla i els shaders dins del mòdul d'escenari; l'exportació per defecte és una funció de muntatge que rep un contenidor i retorna una funció de desmuntatge. La vista importa per endavant els estils estàtics del disseny.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Quan el navegador no ofereixi WebGPU o l'usuari hagi activat la reducció dels efectes dinàmics, només es mostrarà la imatge de reserva. Un cop es reestableixin els efectes dinàmics, començarà a carregar-se l'escenari. Si la importació falla, es mantindrà la imatge de reserva; les importacions que es completin després del desmuntatge no iniciaran l'animació.
