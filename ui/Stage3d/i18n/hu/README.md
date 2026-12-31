# Háromdimenziós vászon és statikus tartalékkép

Alapértelmezetten közvetlenül WebGPU-val indul, nem renderel helytartó képet, és nem állít be időtúllépési várakozást. Kizárólag csökkentett dinamikus effekteknél, WebGPU nem érhetőségénél, inicializálási vagy rajzolási hibánál, illetve eszköz elvesztésénél csatolja a JS dinamikusan a `<img class="StageFallback">` elemet, amelyet az első keret visszaállítása után automatikusan eltávolít.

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

- `fallback_url`: JS `import`-tal betöltött statikus tartalék SVG-cím. A CSS már nem használja a `::before`-t vagy a `--stage-image`-t.

- `poseMake()`: az adott példány animációs állapotát hozza létre.
- `render(device, canvas, pose)`: aszinkron módon `[draw, stop, drop]`-t ad vissza. Ha nem sikerül képet beküldeni, a `draw(force, rect)` `false`-t ad vissza; a `drop()` a nyugalmi időszakban felengedheti az átmeneti renderelési kiegészítő elemeket.
- `animate(host, pose, frame, hide, connect)`: csatolja a hajtási ciklust és a bemeneti eseményeket, majd tisztítási függvényt ad vissza. Ha a `frame(force, rect, idle)` hamis értéket ad vissza, az adott képkocka `SKIP`-et ad vissza, a nyugalmi képkocka pedig `STOP`-ot; a `hide?.()` a látómezőből való kilépéskor, az oldal elrejtésekor vagy a dinamikus hatás gyengítésekor szinkronban nullázza az állapotot.
- `companion`: opcionális kísérő vászon (pl. [3D logó](../../../Word3d/i18n/zh/README.md)), amely `(device, host, pose)`-t kap, és `[sync, release, reset, connect, rest]`-t ad vissza (az utolsó két elem elhagyható). A kísérő vászon hibája nem befolyásolja a fő vászon tovább futását.
- Az első beágyazásnál, ha a csökkentett mozgás hatása engedélyezve van, a komponens nem kér berendezést; a dinamikus hatás visszaállítását követően indul el az inicializálás. Ha a berendezés nem érhető el, az inicializálás sikertelen, rajzhiba jelentkezik, vagy a berendezés elveszik, a statikus képet megtartják, automatikus újrapróbálkozás nélkül.
- Idempotens kiveteltási függvényt ad vissza: `unmount()`, az aszinkron inicializálás közbeni kivetelés sem indítja el újra a ciklust.

## Jelenetek igény szerinti betöltése

A főoldali nézetben importálja a `Stage3d/lazy.js` fájlból a `lazyStage`-ot. A rajzoló, a háló és a shaderprogram importálását helyezze a jelenetmodulba. Az alapértelmezett export egy mount-függvényt ad, amely a konténert paraméterként veszi, és eltávolítási függvényt ad vissza. A nézet előre importálja a statikus elrendezési stílusokat.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Ha a böngésző nem biztosít WebGPU-t, vagy a felhasználó engedélyezte a dinamikus effektek csökkentését, csak a tartalékábrát mutassa. A dinamikus effektek visszaállítása után kezdje el a jelenet betöltését. Betöltési hiba esetén maradjon a tartalékábra; ha a betöltés az eltávolítás után fejeződik be, az animáció ne induljon el.
