# Kolmemõõtmeline pind ja staatiline varupilt

Vaikimisi käivitatakse WebGPU otse, mahaasetuspilti ei joonistata ega aegumise ootust ei seata. Ainult dinamikafektide vähendamisel, WebGPU saadamatu olemise, inicialiseerimise või joonistamise viga ning seadme kadumise korral liidab JS dünaamiliselt `<img class="StageFallback">`, esimese kaadri taastumisel eemaldatakse see automaatselt.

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

- `fallback_url`: JS-i `import`i kaudu tuudud staatiline varu SVG-aadress. CSS ei kasuta enam `::before` ega `--stage-image`.

- `poseMake()`: loob antud instantsi animatsiooni oleku.
- `render(device, canvas, pose)`: asünkroonselt tagastab `[draw, stop, drop]`. Kui kaadrit ei õnnestu esitada, tagastab `draw(force, rect)` väärtuse `false`; `drop()` vabastab seisupaares ajutised renderduslisandid.
- `animate(host, pose, frame, hide, connect)`: seob draiveratsingu ja sisendid ning tagastab puhastusfunktsiooni. Kui `frame(force, rect, idle)` tagastab vale, tagastab käesolev kaader `SKIP`; seisukaader tagastab `STOP`; `hide?.()` teenib sünkroonse lähtestuse, kui vaateväljast lahkutakse, leht peidetakse või dünaamilised efektid vähendatakse.
- `companion`: valikuline kaaskanvas (nt [3D logotüüp](../../../Word3d/i18n/zh/README.md)), mis võtab vastu `(device, host, pose)` ja tagastab `[sync, release, reset, connect, rest]` (kaks viimast on valikulised). Kaaskanvasi ebaõnnestumisel jätkab peakanvas tööd.
- Kui esimesel mahuil on vähendatud dünaamilised efektid lubatud, komponent ei küsi seadme, vaid ootab dünaamiliste efektide taastumist ja alles siis lähtestab. Seadme kättesaamatuses, lähtestamise ebaõnnestumisel, joonistuse eris või seadme kaotamisel hoitakse staatilist pilti; automaatset uuesti proovi ei tehta.
- Tagastab idempotse demonteerimisfunktsiooni `unmount()`; asünkroonse initializeerimise käigus demonteerimine ei käivita tsüklit enam.
