# Oficialios svetainės pagrindinio puslapio 3D logotipas

Parama trimatiems logotipams – plokščio kontūro apbrėžimas, įstrižos pjūvio linijos, keraminių sluoksnių skysto spalvos įpylimas, trimatės vielinės geometrijos ekstruzija, pagrindinės plokštumos skysto spalvos įpylimas, o vėliau – įstribo įsklandymas, atšokimas ant pelutės ir perspaudimas. Per [Stage3d](../../../Stage3d/i18n/zh/README.md) keičiamos statinės piešinės ir drobė, [wgpu](../../../wgpu/i18n/zh/README.md) pagrindu valomas WebGPU atvaizdavimas, o kai įranga nepasiekiama arba įjungti sumažinti dinamiški efektai, rodomas įterptas SVG.

Konteineris turi vienu metu deklaruoti `Stage3d` ir `Logo3d`, o drobė turi būti pirmasis vaiko elementas; konteinerio plotis nurodomas per stilių. Atsarginis SVG perduodamas per JS `import` į [Stage3d](../../../Stage3d/i18n/zh/README.md) ir įkeliamas tik tada, kai sumažintas judėjimas, WebGPU nepasiekiamas arba įvyksta klaida.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Neprivaloma: sinchroniškai valdyti erdvinį raidžių logotipą
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` – konteineris su
- Sinchroniškai įvedant žodinį ženklą, pagrindinė antraštė ir trumpas aprašymas pradedami braižyti vienu metu, o tuščiavidurė bazinė linija ilgėja kartu su rašymu. Pamatinis sluoksnis vietoje ištiesia įstrižas linijas, po to pakeliamas žemesnis vidurinis tarpiklis ir aukštesnis tuščiaviduris viršutinis karkasas be įstrižų linijų, tada skirtingu metu įpilama skysčio ir nuleidžiama atgal ant pamatinio sluoksnio. Spustelėjus piktogramą, animacija kartojama. Bendra teksto trukmė koreguojama [animacijos laiko juostoje](../../js/timing.js) esančiu `TITLE_DRAW`, nekeičiant piktogramos įskridimo greičio.
- Grąžinama idempentiška atkabinimo funkcija `unmount()` – paskyrus ją sustabdomas ciklas, atjungiami rodikliai ir atleidžiami GPU ištekliai.
