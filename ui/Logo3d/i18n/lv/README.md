# Tīmekļa vietnes galvenās lapas 3D logotips

Atbalstīts trīsdimensiju logo ar šādām iespējām: plakana kontūra apmelēšana, slīpa šķērsgriezums, keramikas starpslāņa šķidruma krāsošana, trīsdimensiju karkasa izstiepa, galvenās virsmas šķidruma krāsošana, kā arī sekojošā slīkā griezumā ielidošana, atpakaļlēciena apturēšana un klikšķa atkārtota atskaņošana. Ar [Stage3d](../../../Stage3d/i18n/zh/README.md) pārslēdz starp statisko attēlu un canvas, izmantojot [wgpu](../../../wgpu/i18n/zh/README.md) vadītu WebGPU renderēšanu; ja ierīce nav pieejama vai ir aktivizēts samazinātas kustības režīms, tiek rādīts iebūvētais SVG.

Konteinerim jāpasludina gan `Stage3d`, gan `Logo3d`, un audeklam jābūt pirmajam meitas elementam; konteinera platumu nosaka ar stilu. Rezerves SVG tiek ievadīta caur JS `import` uz [Stage3d](../../../Stage3d/i18n/zh/README.md) un pievienota tikai tad, ja dinamiskie efekti ir samazināti, WebGPU nav pieejams vai ir radusies kļūda.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Neobligāts: sinhroni vadīt 3D vārdzīmi
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`：`host` ir konteners ar kanvu, `companion` ir neobligāts pavadona komponents (piem., [3D vārdzīme](../../../Word3d/i18n/zh/README.md)).
- Sinhroni ievadot logotipu, galvenais nosaukums un apraksts sāk rakstīt vienlaikus, un tukšā bāzes līnija pagarinās līdzi ar rakstīšanu. Pamatuzmetums uz vietas izklāj slīpās līnijas, pēc tam tiek pacelta zemāka vidējā slāņa starplikne un augstāks, bez slīpajām līnijām tukšs augšējā slāņa karkass, tad ar laika nobīdi tiek ievadīts šķidrums un atgriežas uz pamatuzmetuma. Noklikšķinot uz ikonas, notiek atkārtota atskaņošana. Teksta kopējais ilgums tiek pielāgots [animācijas grafikā](../../js/timing.js) iestatījumā `TITLE_DRAW`, nemainot ikonas ienākšanas ātrumu.
- Atgriež idempotu izkraušanas funkciju `unmount()`; to izsaukot, tiek apturēts cikls, atsaists rādītājs un atbrīvoti GPU resursi.
