# Hivatalos weboldal főoldalának háromdimenziós logója

Támogatott 3D logó, amely sík kontúrvonal rajzolást, ferde metszetet, kerámia köztes rétegű folyadékszín-töltést, 3D drótváz extrúziót és főfelületi folyadékszín-töltést biztosít; ezeket követően ferde vágású behajtás, rugós lebegés és kattintásra történő újrafutás valósul meg. A [Stage3d](../../../Stage3d/i18n/zh/README.md) kapcsolóval váltható statikus kép és vászon között; a [wgpu](../../../wgpu/i18n/zh/README.md) alapon futó WebGPU rendereléssel működik, ha az eszköz nem érhető el, vagy csökkentett dinamikus effekt van engedélyezve, beépített SVG-t jelenít meg.

A konténernek egyszerre kell deklárálnia a `Stage3d`-t és a `Logo3d`-t, a vászon első gyerekelemként szerepel, a konténer szélességét stílussal adjuk meg. A tartalék SVG-t JS `import` útján adjuk át a [Stage3d](../../../Stage3d/i18n/zh/README.md) elemben; csak csökkentett dinamikus effektek, nem elérhető WebGPU vagy hiba esetén kerül telepítésre.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Opcionális: szinkronban hajtja a háromdimenziós szólogót
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: a `host` a vászonnal rendelkező konténer, a `companion` pedig egy opcionális kísérőkomponens (pl. [háromdimenziós szólogó](../../../Word3d/i18n/zh/README.md)).
- Ha a logótipust szinkronban adjuk át, a főcím és az ismertető egyszerre elindul, az üres alapvonal az írással arányosan nyúlik. Az alapváz az eredeti pozíciójában átlós vonalakkal töltődik, majd az alacsonyabb középső réteg és a magasabb, átlós vonal nélküli üres felső vázszerkezet felhúzódik, ezután eltolva folyadékot juttat, majd visszatér az alapvázhoz. A ikonra kattintva újra lejátszható. A szöveg össztartama a [animációs időbeosztás](../../js/timing.js) `TITLE_DRAW` mezőjében módosítható, az ikon belépési sebességét nem változtatja.
- Idempotens unmount függvényt ad vissza: `unmount()`; a hívást követően leállítja a ciklust, leoldja a mutatókat és felszabadítja a GPU-erőforrásokat.
