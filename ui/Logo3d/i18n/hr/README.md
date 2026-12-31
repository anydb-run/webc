# Trodimenzionalni logotip početne stranice

Podržava obrublavanje ravninskog kontura, dijagonalni presjek, tekuće bojenje keramičkog međusloja, trodimenzionalno izvlačenje žičnog okvira i tekuće bojenje glavne površine te naknadni dijagonalni let pri ulasku, odskok pri lebdenju i ponovno pokretanje klikom trodimenzionalnog logotipa. Preklop statičke slike i platna putem [Stage3d](../../../Stage3d/i18n/zh/README.md), WebGPU renderiranje pokretano na temelju [wgpu](../../../wgpu/i18n/zh/README.md); pri nedostupnosti uređaja ili uključenoj opciji smanjenih dinamičkih efekata prikazuje se ugrađeni SVG.

Kontejner mora istovremeno deklarirati `Stage3d` i `Logo3d` s platnom kao prvim podređenim elementom, a širinu kontejnera definira se stilom. Rezervni SVG unosi se putem JS `import` u [Stage3d](../../../Stage3d/i18n/zh/README.md), a montaža se izvodi isključivo kada su dinamički efekti smanjeni, WebGPU nije dostupan ili dođe do greške.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Opcionalno: sinhrono pokretanje trodimenzionalnog logotipa
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` je kontejner s platnom, `companion` je opcionalna pratiteljska komponenta (npr. [trodimenzionalni logotip](../../../Word3d/i18n/zh/README.md)).
- Kada se logotip unese sinhronizirano, naslov i opis počinju crtati istovremeno, a prazna referentna linija produžava se tijekom pisanja. Podloga na originalnom položaju postavlja dijagonale, zatim se podiže niži srednji jastučić i viši gornji prazni okvirenje bez dijagonala, nakon čega se s razmakom ispunjava tekućinom i vraća na podlogu. Klikom na ikonu ponavlja se reprodukcija. Ukupno trajanje teksta prilagođava se u `TITLE_DRAW` u [animacijskom rasporedu](../../js/timing.js), a brzina ulaska ikone ostaje nepromijenjena.
- Vraća idempotentnu funkciju odjavanja `unmount()`. Nakon poziva zaustavlja petlju, odvezuje pokazivače i oslobađa GPU resurse.
