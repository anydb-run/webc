# Webgune ofizialaren orri nagusiko marka 3D-a

3D logotipoa eusten du, honako ezaugarri hauek: planoaren inguruneen marrazketa, diagonaletako zatiak, keramika geruzako likido koloreztatzea, 3D harlasteruaren luzatzea, goi-azaleko likido koloreztatzea, eta ondoren, obliko menderatzea, itzulera-hurbilketa eta klik berrabiaraztea. [Stage3d](../../../Stage3d/i18n/zh/README.md) bidez irudi estatikoak eta kanboa artean aldatzeko, [wgpu](../../../wgpu/i18n/zh/README.md) abiarazten du WebGPU errendatzea; gailua erabilgaitz edo mugimendu efektuak murriztea gaituta badago, SVG barrukoa erakusten da.

Kontaketak `Stage3d` eta `Logo3d` aldi berean deklaratu behar ditu, eta kanbanak lehen ize-elementua izan behar du; estilez zehazten da kontakinaren zabalera. Ordezko SVG-a JS-eko `import`-ek [Stage3d](../../../Stage3d/i18n/zh/README.md)-ra sartzen da, mugimendu-efektuak murriztuta daudenean, WebGPU erabilgarri ez dagoenean edo errore bat gertatzen denean soilik kargatzen da.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Aukera: marka 3D-ak sinkronizaturik gidatu
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`：`host` kanbaia duen kontainerra da; `companion` konponente ausagarria da (adibidez, [marka 3D](../../../Word3d/i18n/zh/README.md)).
- Logotipoa sinkronizatuta sartzean, izenburu nagusia eta azalpena aldi berean hasten dira idazten, eta huts oin-lerroak idazketarekin luzatzen du. Oinarri-lanbidea jatorrizko posizioan diagonalak jarri egiten ditu; gero, ertze-mailako apurki baxuagoa eta diagonala gabeko huts goiko esploia altuagoa igo egiten dira, eta desfasatuta likidoa erdiarazten da oinarri-lanbideara itzulita. Ikonoa sakatu berriz erreproduzitzeko. Testuaren guztizko iraupena [Animazio-taula](../../js/timing.js)-ko `TITLE_DRAW`-n doitzekoa da, ikonoaren sartze-abiadura aldatu gabe.
- `unmount()` desmuntatze-funtzio idempotentea itzultzen da; deitu ondoren, zikloa gelditu, pointer deslotatu eta GPU baliabideak askatu egiten dira.
