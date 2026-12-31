# 3D-kanvas og statisk fallback-bilete

Ssom standard startast WebGPU direkte, utan å renderare eit halebilde og utan tidsavgrensa ventetid. Berre ved reduserte dynamiske effektar, at WebGPU er utilgjengeleg, mislukka initialisering eller teikning, samt tap av utstyr, vert `<img class="StageFallback">` montert dynamisk av JS, og fjerna automatisk etter at den fyrste ramma er gjenderva.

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

- `fallback_url`：Den statiske reserv-SVG-URLen som vert importert via JS `import`. CSS brukar ikkje lenger `::before` eller `--stage-image`.

- `poseMake()`: Opprettar animasjonstilstanden for denne instansen.
- `render(device, canvas, pose)`: Returnerer asynkront `[draw, stop, drop]`. Når eit bilde ikkje kan leverast, returnerer `draw(force, rect)` `false`; `drop()` kan frigjere midlertidige render-vedlegg i roperiodar.
- `animate(host, pose, frame, hide, connect)`: Bindar drivløkka og inndata og returnerer ein rydningsfunksjon. Når `frame(force, rect, idle)` returnerer ein falsy-verdi, returnerer denne bilen `SKIP`; i ro-bilete returnerast `STOP`; `hide?.()` brukast for synkron tilbakestilling ved forlating av visningsvinduet, skjuling av sida eller reduserte bevegelser.
- `companion`: Valgfritt medfølgjande kanvas (t.d. [3D-ordmerke](../../../Word3d/i18n/zh/README.md)), tek imot `(device, host, pose)` og returnerer `[sync, release, reset, connect, rest]` (de to siste kan utlatast). Ved feil i kanvasen påverkar det ikkje at hovudkanvasen fortset å køyre.
- Ved første montering med reduserte bevegelser slått på, etterspurnar ikkje komponenten ein enhet, og ventar til bevegelsane er gjenoppretta før initialisering. Når enheten er utilgjengeleg, initialisering feilslagast, det oppstår teikn-feil eller enheten går tapt, bevarast det statiske biletet utan automatisk gjentaking.
- Returnerer ein idempotent avmonteringsfunksjon `unmount()`; avmontering under asynkron initialisering startar ikkje løkka heller.

## Last inn scenen ved behov

Importer `lazyStage` frå `Stage3d/lazy.js` i heimesida sitt visningsområde. Legg importane av teiknaren, nettet og shaderane inn i scenemodulen, og la standardeksporten vere ein monteringsfunksjon som tek imot ein behaldar og returnerer ein avlastingsfunksjon. Visninga tek inn dei statiske layoutstilane på førehand.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Når nettlesaren ikkje tilbyr WebGPU, eller brukaren har slått på reduserte rørsler, skal berre reservebiletet visast. Når rørslene blir slått på att, byrjar lastinga av scenen. Dersom importen mislykkast, blir reservebiletet ståande; ein import som blir fullført etter avlasting, startar ikkje animasjonen.
