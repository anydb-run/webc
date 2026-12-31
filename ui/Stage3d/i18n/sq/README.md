# Canvas 3D dhe imazhi statik i rezervës

Në mënyrë të cilësuar, WebGPU fillon drejtpërdrejt, pa renderuar imazh placeholder dhe pa vendosur pritje me skadencë. Vetëm kur lëvizja zvogëlohet, kur WebGPU nuk është i disponueshëm, kur fillimi ose renderimi dështojnë, si dhe kur humbet pajisja, JS e bashkëngat në mënyrë dinamike `<img class="StageFallback">`, e cila hiqet automatikisht pas rikuperimit të kornizës së parë.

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

- `fallback_url`: adresa statike e SVG-të rezervë, e importuar me `import` të JS. CSS nuk përdor më `::before` ose `--stage-image`.

- `poseMake()`: krijon gjendjen e animimit të këtij instanca.
- `render(device, canvas, pose)`: kthen asinkronisht `[draw, stop, drop]`. Kur dorëzimi i pamjes nuk është i mundur, `draw(force, rect)` kthen `false`; `drop()` mund të lëshojë shtesat e përkohshme të renderimit gjatë qetësisë.
- `animate(host, pose, frame, hide, connect)`: lidh ciklin e shtytjes me hyrjet dhe kthen funksionin e pastrimit. Kur `frame(force, rect, idle)` kthen vlerë fals, korniza aktuale kthen `SKIP`, korniza e qetë kthen `STOP`; `hide?.()` përdoret për të resetuar sinkronisht kur dal jashtë vizorit, kur faqja fshihet ose kur zvogëlohen efektet dinamike.
- `companion`: canvas shoqërues opsional (p.sh. [shkrim 3D](../../../Word3d/i18n/zh/README.md)); merr `(device, host, pose)` dhe kthen `[sync, release, reset, connect, rest]` (dy të fundit mund të lënë në anë). Dështimi i canvas-it shoqërues nuk pengon vazhdimin e animit kryesor.
- Në montimin e parë, nëse efektet dinamike janë zvogëlur, komponenti nuk kërkon pajisje; inicializohet vetëm pas rikthimit të efekteve dinamike. Nëse pajisja nuk është e disponueshme, nëse inicializimi dështon, nëse ndodh përjashtim vizimi ose nëse pajisja humbet, ruaji imazhin statik — pa ripërpjekje automatike.
- Kthen funksionin idempotent të shkëputjes `unmount()`; shkëputja mes inicializimit asinkron nuk rifillon ciklin.

## Ngarkimi i skenës sipas nevojës

Në pamjen e faqes kryesore, importoni `lazyStage` nga `Stage3d/lazy.js`. Vendosni importet e vizuesit, rrjetës dhe hijesuesit brenda modulit të skenës. Funksioni i montimit, i eksportuar si parazgjedhje, merr një enë dhe kthen një funksion çmontimi. Pamja përfshin paraprakisht stilet e planifikimit statik.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Kur shfletuesi nuk ofron WebGPU ose kur përdoruesi i ka aktivizuar efektet dinamike të reduktuara, shfaqet vetëm imazhi rezervë. Pasi efektet dinamike të rivendosen, fillon ngarkimi i skenës. Në rast dështimi të importit, ruhet imazhi rezervë; importet që përfundojnë pas çmontimit nuk nisin animacionin.
