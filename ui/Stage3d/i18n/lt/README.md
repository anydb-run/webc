# 3D drobė ir statinis atsarginis vaizdas

Numatyta tiesiog paleisti WebGPU, neatvaizduojant užimties vietos paveikslėlio ir nenustatant laukimo termino. Tik kai sumažinami dinamiški efektai, WebGPU nepasiekiama, nepavyksta inicializuoti ar atvaizduoti arba prarandamas įrenginys, JS dinamiškai prijungia `<img class="StageFallback">`, o atstatę pirmąjį kadrą – jį automatiškai pašalina.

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

- `fallback_url`: statinis atsarginis SVG adresas, importuojamas per JS `import`. CSS nebe naudoja `::before` ar `--stage-image`.

- `poseMake()`: sukuria šios instancijos animacijos būseną.
- `render(device, canvas, pose)`: asinchroniškai grąžina `[draw, stop, drop]`. Negalint pateikti kadro `draw(force, rect)` grąžina `false`; `drop()` nejudėjimo metu gali išleisti laikinuosius vaizdymo priedus.
- `animate(host, pose, frame, hide, connect)`: prijungia variklio ciklą ir įvestį bei grąžina valymo funkciją. Kai `frame(force, rect, idle)` grąžina neigiamą reikšmę, šis kadras grąžina `SKIP`, nejudėjimo kadras – `STOP`; `hide?.()` – sinchroninis atstatymas palikus vaizdo lauką, slėgiant puslapį arba sumažinant dinamiškumo efektus.
- `companion`: neprivaloma palydovo drobė (pvz., [erdvinis logotipas](../../../Word3d/i18n/zh/README.md)), gauna `(device, host, pose)` ir grąžina `[sync, release, reset, connect, rest]` (paskuos dvi galima palikti). Palydovo drobės klaida netrukdo pagrindinei drobei toliau veikti.
- Pirmojo prisijungimo metu, jei įjungtas sumažytas dinamiškumas, komponentas neprašo įrenginio; inicializacija atliekama tik atkūrus dinamiškumą. Kai įrenginis nepasiekiamas, inicializacija nesėkminga, piešimo metu kyla išimtis arba įrenginys prarandamas, išlaikomas statinis paveikslėlis; automatinis kartojimas nevyksta.
- Grąžinama idempentiška atjungimo funkcija `unmount()`; atjungus per asinchroninę inicializaciją, ciklas nebeprasideda.

## Scenos įkėlimas pagal poreikį

Pagrindinio puslapio vaizde importuokite `lazyStage` iš `Stage3d/lazy.js`. Rendererio, tinklelio ir shaderio importavimą įtraukite į scenos modulį; pagal nutylėjimą eksportuojama montavimo funkcija priima konteinerį ir grąžina atmontavimo funkciją. Vaizas iš anksto įkelia statinius išdėstymo stilius.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Jei naršyklė nepalaiko WebGPU arba naudotojas įjungo redukuotus dinamiškus efektus, rodomas tik atsarginis vaizdas. Atkūrus dinamiškus efektus, pradedama įkelti sceną. Nepavykus importuoti, atsarginis vaizdas išlieka; importui užbaigus po atmontavimo, animacija nepradedama.
