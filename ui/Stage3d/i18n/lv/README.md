# Trīsdimensiju kanvass un statiskais rezerves attēls

Pa noklusējumu WebGPU tiek uzsākta tieši, aizstājattēls netiek renderēts un laika limitu gaidīšana netiek iestatīta. Tikai samazinātas kustības, WebGPU nepieejamības, inicializācijas vai renderēšanas kļūdas, kā arī ierīces zaudēšanas gadījumā JS dinami pievieno `<img class="StageFallback">`, un pēc pirmā kadra atjaunošanas tas tiek automātiski noņemts.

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

- `fallback_url`: statiska rezerves SVG adrese, kura tiek importēta caur JS `import`. CSS vairs nelieto `::before` vai `--stage-image`.

- `poseMake()`: izveido šīs instances animācijas stāvokli.
- `render(device, canvas, pose)`: asinhroni atgriež `[draw, stop, drop]`. Ja attēlu nevar ierakstīt, `draw(force, rect)` atgriež `false`; `drop()` miera periodā var atbrīvot pagaidu renderēšanas piederumus.
- `animate(host, pose, frame, hide, connect)`: saista vadības ciklu un ievadus un atgriež tīrīšanas funkciju. Kad `frame(force, rect, idle)` atgriež aplaidu vērtību, šis kads atgriež `SKIP`, bet miera kads atgriež `STOP`; `hide?.()` tiek izmantots, lai sinhroni atgrieztu stāvokli, iznākot no skata lauka, paslēpot lapu vai samazinot
- `companion`: neobligāts pavadošais kanviss (piem., [telpiskais logotips](../../../Word3d/i18n/zh/README.md)), kas pieņem `(device, host, pose)` un atgriež `[sync, release, reset, connect, rest]` (pēdējos divus var izlaist). Ja pavadošajā kanvisi rodas kļūda, tas neietekmē aktīvā kanvisa darbību.
- Ja pie pirmās montēšanas ir ierobežotas kustības, komponents neprasī ierīci, un inicializācija notiek tikai pēc kustību ierobežojuma atcelšanas. Ja ierīce nav pieejama, inicializācija neizdodas, zīmēšanas laikā rodas izņēmums vai ierīce tiek zaudēta, tiek saglabāts statiskais attēls, un automātiska atkārtota mēģināšana nenotiek.
- Atgriež idempenta demontēšanas funkciju `unmount()`; pat ja demontēšana notiek asinhronās inicializācijas laikā, cikls vairs netiks uzsākts.

## Ainas ielāde pēc pieprasījuma

Sākumlapas skatā no `Stage3d/lazy.js` importējiet `lazyStage`. Zīmētāja, režģa un šeideru importēšanu ieliekiet ainas modulī; noklusējuma eksports ir piestiprināšanas funkcija, kas pieņem konteineri un atgriež atinstalēšanas funkciju. Skats iepriekš importē statiskos izkārtojuma stilus.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Ja pārlūkprogramma nepiedāvā WebGPU vai lietotājs ir iespējojis samazinātu kustību, tiek rādīts tikai rezerves attēls. Pēc dinamisko efektu atjaunošanas sākas ainas ielāde. Ja importēšana neizdodas, rezerves attēls tiek saglabāts; importēšana, kas pabeigta pēc atinstalēšanas, nesāks animāciju.
