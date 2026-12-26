# Veebisaidi kodulehe 3D-logo

Kolmemõõtmeline logo toetab tasapinnalist kontuuri joonistamist, kaldelisi lõikeid, keraamiliste kihtide vedelikuvärvimist, kolmemõõtmeliste raamistruktuuride venitamist, põhipindade vedelikuvärvimist ning seejärel kaldelise sisseliitumist, tagasilükkuvat hõljumist ja klikiga uuesti esitamist. Staatilise pildi ja kanvas vahel lülitatakse [Stage3d](../../../Stage3d/i18n/zh/README.md) kaudu, WebGPU renderdamine toimub [wgpu](../../../wgpu/i18n/zh/README.md) baasil ning kui seade ei ole kasutatav või on vähendatud dünaamiliste efektide eelistus sisse lülitatud, kuvatakse sisseehitatud SVG.

Kontaineris peavad olema samal ajal deklareeritud nii `Stage3d` kui ka `Logo3d`, kanvas peab olema esimene alamelement ning kontaineri laius määratakse stiili kaudu. Vari SVG edastatakse [Stage3d](../../../Stage3d/i18n/zh/README.md) kaudu JS `import`i ning paigaldatakse ainult siis, kui vähendatud dünaamilised toimed on sisse lülitatud, WebGPU pole saadaval või ilmub viga.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Valikuline: sünkroonselt juhtida ruumilist logot
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` on canvasiga konteiner, `companion` on valikuline kaasakomponent (nt [ruumiline logo](../../../Word3d/i18n/zh/README.md)).
- Kui sõnumärk edastatakse sünkroonselt, alustavad pealkiri ja lühikirjeldus joonistamist samaaegselt ning õõnes alusjoon pikkeneb kirjutamisel. Aluskiht katkeb algasendis diagonaaljoontega, seejärel tõstetakse üles lühem keskmise kihi padjundus ja kõrgem diagonaaljooneta õõnes ülemine raam ning vedelik süstitakse asünkroonselt, seejärel langeb see tagasi aluskihi peale. Ikooni klõpsuga taastub animatsioon. Teksti kogukestust reguleeritakse [animatsiooni ajatabelis](../../js/timing.js) `TITLE_DRAW`-is, ilma et ikooni sisenemise kiirust muudeta.
- Tagastab idempotentse demonteerimise funktsiooni `unmount()`; selle kutsumisel peatatakse tsükkel, näitajad lahutatakse ja GPU ressursid vabastatakse.
