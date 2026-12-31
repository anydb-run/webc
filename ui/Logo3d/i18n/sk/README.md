# Trojrozmerné logo na úvodnej stránke oficiálneho webu

Podporuje obrysovanie plochých kontúr, šikmé rezy, tekutú farbu s keramickými vrstvami, extrúziu 3D drôtovej mriežky a tekutú farbu hlavnej plochy trojrozmerného loga, ako aj následný šikmý prílet, pružné visenie pri prehýbaní kurzorom a prehranie po kliknutí. Prepnutie medzi statickým obrázkom a plátom prostredníctvom [Stage3d](../../../Stage3d/i18n/zh/README.md), vykresľovanie WebGPU na základe [wgpu](../../../wgpu/i18n/zh/README.md); ak zariadenie nie je k dispozícii alebo je zapnuté zníženie dynamických efektov, zobrazí sa zabudované SVG.

Kontajner musí súčasne deklarovať `Stage3d` a `Logo3d`, pričom plátno slúži ako prvý dohodný prvok; šírku kontajnera sa určuje štýlom. Záložné SVG sa cez JS `import` prepojí do [Stage3d](../../../Stage3d/i18n/zh/README.md) a pripojí sa iba pri redukovaných animáciách, nedostupnosti WebGPU alebo chybe.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Voliteľné: synchronné poháňanie priestorového logotypu
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` je kontajner s plátnom, `companion` je voliteľný sprevádzajúci komponent (napr. [priestorový logotyp](../../../Word3d/i18n/zh/README.md)).
- Pri synchronnom pripojení logotypu sa hlavný titul a popis začnú kresliť súčasne; vyhĺbená referenčná čiara sa predlžuje s postupom písania. Podklad sa na mieste vyplní šikmými čiarami, následne sa zdvihne nižšia stredná podložka aj vyšší dutý horný rám bez šikmých čiar, potom sa vykoná posunuté vstrekovanie s návratom na podklad. Kliknutím na ikonu sa prehrá znova. Celkovú dĺžku textu sa nastavuje v `TITLE_DRAW` v [čase osi animácie](../../js/timing.js); rýchlosť preletu ikony sa nemení.
- Vracia idempotentnú funkciu na odpojenie `unmount()`; po jej vyvolaní sa zastaví slučka, odpoja sa ukazovatele a uvoľnia sa GPU zdroje.
