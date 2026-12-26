# Etusivun kolmiulotteinen logo

Tukee tasoprofiilin kontuuri, vino poikkileikkaus, kerrosamitoidun lasittaman nestemäinen väriinjektointi, 3D-keilamon venyttäminen ja pääpinnan nestemäinen väriinjektointi sekä myöhempi vino lensi-sisään, kimmoileva hover ja klikkauksen toisto -kolmiulotteinen logo. [Stage3d](../../../Stage3d/i18n/zh/README.md) avulla vaihdetaan staattisen kuvan ja kanvasin välillä. [wgpu](../../../wgpu/i18n/zh/README.md) pohjainen WebGPU-renderöinti; kun laite ei ole käytettävissä tai lievennetty liike on aktiivinen, näytetään sisäinen SVG.

Astian on määriteltävä sekä `Stage3d` että `Logo3d`, ja kaavan tulee olla ensimmäinen lapsialkio; astian leveys määritellään tyylillä. Varamuotona toimiva SVG tuodaan JS:n `import`-lauseella [Stage3d](../../../Stage3d/i18n/zh/README.md):aan, ja se mountataan vain, jos liikevaikutteet on kevennetty, WebGPU ei ole käytettävissä tai on ilmennyt virhe.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Valinnainen: synkroninen 3D-merkinnän ajo
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` on canvas varustettu kontti, `companion` on valinnainen kumppanikomponentti (esim. [3D-merkintä](../../../Word3d/i18n/zh/README.md)).
- Kun logotyyppi luetaan samanaikaisesti, pääotsikko ja esittelyteksti aloittavat piirron yhtä aikaa ja tyhjä perusviivi venyy kirjoittamisen edetessä. Aluskuvio levittää viistoviivat paikalleen, sen jälkeen nostaa matalamman keskikerroksen välilevyn ja korkeamman viivattoman tyhjän ylärunkon ja lopuksi suorittaa vuorollisella viiveellä nesteinjektion palauttaen aluskuvioon. Klikkaa kuvaketta toistaaksesi. Tekstin kokonaiskesto säädetään [animaatioaikajan](../../js/timing.js) `TITLE_DRAW`-parametrissa, eikä kuvakkeen lentämisenopeutta muuteta.
- Palauttaa idempotentin purkufunktion `unmount()`, joka kutsuttuaan lopettaa silmukan, irrottaa osoittimet ja vapauttaa GPU-resurssit.
