# Tridimensia kanvaso kaj statika rezerva bildo

Per defaŭton rekte komenci WebGPU-n, ne renderi lokbildon, ne instanci superperiodon de atendo. Nur kiam reduktita dinamika efiko, WebGPU ne disponebla, inicialigo aŭ desegno malsukcesas, aŭ ekiparo perdis, JS diname montigu `<img class="StageFallback">`; post la restarigo de la unua kadro, aŭtomate forigu ĝin.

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

- `fallback_url`: statika rezerva SVG-adreso, enportita per JS `import`. CSS plu ne uzas `::before` aŭ `--stage-image`.

- `poseMake()`: kreu la animacian ŝtaton de tiu ĉi ekzemplero.
- `render(device, canvas, pose)`: asinkrone revenu `[draw, stop, drop]`. Se la kadraro ne povas esti submetata, `draw(force, rect)` revenu `false`; `drop()` povas liberigi provizorajn rendertajn aldonaĵojn dum la kvietperiodo.
- `animate(host, pose, frame, hide, connect)`: ligu la ŝovciklon kaj la enigojn kaj revenu purigan funkcion. Se `frame(force, rect, idle)` revenu falsean valoron, la nuna kado revenu `SKIP`; kvietaj kadroj revenu `STOP`; `hide?.()` servas por sinkrone restarigi kiam oni lasas la vidkameron, kaŝas la paĝon aŭ malfortigas dinamikajn efikojn.
- `companion`: elektebla akompana kanvaso (ekz. [triaxiala vortsigno](../../../Word3d/i18n/zh/README.md)), kiu ricevas `(device, host, pose)` kaj revenu `[sync, release, reset, connect, rest]` (la lastaj du povas esti omittaj). Fiasko de la akompana kanvaso ne influas la daŭran ekzekutadon de la ĉefa kanvaso.
- Se dum la unua aldonado reduktaj dinamikaj efikoj estas aktivitaj, la komponaĵo ne petas aparaton; ĝi inicializos nur post kiam la dinamikaj efikoj estos restauritaj. Kiam la aparato ne estas uzebla, inicializado malsukcesas, desegnaĵo havas anomalion aŭ la aparato perdiĝas, konservu la statan bildon, sen aŭtomata reprovo.
- Revenue idempotentan demuntan funkcion `unmount()`; eĉ demuntado dum la asinkrona inicializado ne relanĉos la ciklon.

## Ŝarĝi scenon laŭbezone

En la ĉefpaĝa vidaĵo importu `lazyStage` el `Stage3d/lazy.js`. Metu la importojn de la desegnilo, la maŝo kaj la ŝatiloj en la scenmodulon; la defaŭlta eksportaĵo estu muntada funkcio, kiu ricevas ujon kaj returnas malmuntan funkcion. La vidaĵo anticipe enkondukas la statikajn aranĝstilojn.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Se la retumilo ne disponigas WebGPU aŭ la uzanto ebligis malpli viglajn efikojn, montru nur la rezervan bildon. Post restarigo de viglaj efikoj komencu ŝargi la scenon. Se la importado malsukcesas, konservu la rezervan bildon; importado finiĝinta post malmuntado ne startigos la animacion.
