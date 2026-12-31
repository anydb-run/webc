# Kanaba 3Da eta irudi estatiko ordezkaria

Lehenetsiz, WebGPU zuzenean abiarazten da; placeholder-irudiak ez dira iruditzen, eta itxera-mugak ez dira ezartzen. Efektu dinamikoak murriztean, WebGPU ez badago eskuragarri, inizializazioak edo marrazteak huts egin badu, edo gailua galdu bada, JS-k `<img class="StageFallback">` dinamikoki muntatzen du, eta lehen markoa berreskuratzean automatikoki kentzen da.

```html
<div class="Stage3d Mark" aria-hidden="true"><canvas></canvas></div>
```

```stylus
.Mark
  width 160px

  &>canvas
    inset 0
    width 100%
    height 100%
```

```js
import logo_url from './res/logo.svg'

const unmount = Stage3d(host, poseMake, render, animate, companion, logo_url)
```

- `fallback_url`: JS bidez `import`-rekin sartutako estatiko ordezko SVG helbidea. CSS-k ez du orain `::before` edo `--stage-image` erabiltzen.

- `poseMake()`: instantzia honen animazio-egoera sortu.
- `render(device, canvas, pose)`: asinkronoki `[draw, stop, drop]` itzultzen du. Irudia ezin bada bidali, `draw(force, rect)` `false` itzultzen du; `drop()` lasai denboraldietan unibertsio behin-behinekoak askatzeko balio du.
- `animate(host, pose, frame, hide, connect)`: gidatze-zikloa eta sarrera lotu eta garbitzeko funtzioa itzultzen du. `frame(force, rect, idle)` faltsua itzultzen badu, marko horrek `SKIP` itzultzen du; marko lasaia `STOP` itzultzen du; `hide?.()` ikus-eremua utzi, orria ezkutatu edo efektu dinamikoak ahulduz sinkronikoki berrezartzeko balio du.
- `companion`: kanboa laguntzaile aukeragarria (adib., [3D logotipoa](../../../Word3d/i18n/zh/README.md)), `(device, host, pose)` jaso eta `[sync, release, reset, connect, rest]` itzultzen du (bi azkenak utzi daitezke). Kanboa laguntzaileak huts egiten badu, kanboa nagusiaren exekuzioari ez dio eragiten.
- Lehenengoz montatzean efektu dinamikoak ahuldu badira, osiak ez du gailurik eskatzen; efektu dinamikoa berreskuratu arte ez du hasieratzen. Gailua erabilgarri ez bada, hasieratzeak akatsa badu, marrazketa-akatsak gertatzen dira edo gailua galtzen bada, irudi estatikoa mantendu eta ez da automatikoki berrintentzen.
- Desinstalazio funtzio idempotentea `unmount()` itzultzen du; asinkrono hasieratzean desinstalatzen bada ere, ez da ziklorik berriro abiarazten.

## Eszena beharren arabera kargatu

Etxeko ikuspegian, inportatu `lazyStage` `Stage3d/lazy.js` fitxategitik. Marrazgailuaren, saretaren eta shaderren inportazioak eszena-modulu batean jarri; esportazio lehenetsia edukiontzia jasotzen duen eta desmuntatzeko funtzioa itzultzen duen muntatzeko funtzioa izan dadila. Ikuspegiak aurretiaz inportatzen ditu diseinu estatikoko estiloak.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Nabigatzaileak WebGPU eskaintzen ez badu edo erabiltzaileak mugimendu efektuak murrizteko aukera aktibatzen badu, ordezko irudia baino ez da erakusten. Mugimendu efektuak berreskuratzean, eszena kargatzen hasten da. Inportazioak huts egiten badu, ordezko irudia gordetzen da; desmuntatu ondoren osatutako inportazioek ez dute animaziorik abiarazten.
