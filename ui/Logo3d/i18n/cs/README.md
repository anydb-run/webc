# Třídimenzionální logo na úvodní stránce webu

Podporuje obrys plošného konturu, šikmý průřez, tekuté barvení keramických vrstev, extruzi 3D drátového modelu, tekuté barvení hlavních ploch a dále 3D logo se šikmým vletem, odpružením při najetí kurzorem a přehráním při kliknutí. Přepínání mezi statickým obrázkem a plátnem zajišťuje [Stage3d](../../../Stage3d/i18n/zh/README.md), vykreslování WebGPU je řízeno knihovnou [wgpu](../../../wgpu/i18n/zh/README.md); pokud zařízení není k dispozici nebo je zapnutý režim omezených animací, zobrazí se vestavěná SVG grafika.

Kontejner musí současně deklarovat `Stage3d` i `Logo3d`, přičemž plátno je prvním dílčím elementem. Šířku kontejneru specifikujte pomocí stylů. Záložní SVG se předává do [Stage3d](../../../Stage3d/i18n/zh/README.md) přes JS `import` a namontuje se pouze při redukováném pohybu, nedostupnosti WebGPU nebo při výskytu chyby.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Volitelné: synchronní řízení prostorového logotypu
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` je kontejner s plátnem, `companion` je volitelná doprovodná komponenta (např. [prostorový logotyp](../../../Word3d/i18n/zh/README.md)).
- Když se logotyp předá synchronně, hlavní titulek i popis se začnou psát současně a dutá referenční čára se prodlužuje s postupem kresby. Podkladový návrh se na svém místě vyplní šikmými linkami, poté se zvedne kratší střední podložka i vyšší horní kostra bez šikmých linek, následuje posunuté naplnění a návrat na podklad. Kliknutím na ikonu se animace přehraje. Celkovou délku textové animace upravíte v položce `TITLE_DRAW` v [časovém plánu animace](../../js/timing.js); rychlost přilétání ikony se tím nezmění.
- Vrací idempotentní funkci pro odmontování `unmount()`; po jejím zavolání se zastaví smyčka, odpojí se ukazatel a uvolní GPU zdroje.
