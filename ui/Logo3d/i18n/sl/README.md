# Tridimenzionalni logotip na domači strani

Podpira ravninsko konturo, diagonalni prerez, kapljalno polnjenje keramične plasti, iztegnitev 3D žičnega okvira, kapljalno polnjenje glavne plošče ter nadaljnji diagonalni vlet, elastično lebdenje in ponovno predvajanje ob kliku pri 3D logotipu. Z [Stage3d](../../../Stage3d/i18n/zh/README.md) se preklopi med statično sliko in platnom, izris WebGPU pa poganja [wgpu](../../../wgpu/i18n/zh/README.md); kadar naprava ni na voljo ali so omiljeni dinamični učinki, se prikaže vgrajeni SVG.

Posoda mora hkrati deklarirati `Stage3d` in `Logo3d`, pri čemer je platno prvi podrejen element; širino posode določite s slogom. Rezervni SVG se vnese prek JS `import` v [Stage3d](../../../Stage3d/i18n/zh/README.md) in se namesti izključno ob zmanjšanem gibanju, kadar WebGPU ni na voljo ali ob napaki.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Izbirno: sinhronizirano poganjanje tridimenzionalne pisave
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` je vsebnik s platnom, `companion` pa neobvezna spremljevalna komponenta (npr. [tridimenzionalna pisava](../../../Word3d/i18n/zh/README.md)).
- Ob sinhronem vnosu logotipa se glavni naslov in opis začneta pisati hkrati, prazna osna črta pa se podaljšuje s pisanim. Osnutek na svojem mestu napolni s kosočnicami, nato se dvigne krajša srednja ploščica in višji prazni zgornji ogrodje brez kosočnic; po tem se z zamikom vnese tekočina in spusti nazaj na osnutek. Kliknite ikono za ponovno predvajanje. Skupno trajanje besedila prilagodite v `TITLE_DRAW` na [časovnici animacije](../../js/timing.js); hitrost vleta ikone ostane nespremenjena.
- Vrne idempotentno funkcijo za odstranitev `unmount()`; po klicu se cikel ustavi, kazalci razvežejo in GPU-jevi viri sprostijo.
