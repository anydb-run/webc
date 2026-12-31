# 404 erroreko orriaren osagaia

Erdigunean zentratutako 404 abisa eta beira likidozko mutiko txikiaren osagai interaktiboa; begiaren jarraipena, haserre-laserren jaurtiketa eta klik bidezko leherketa eta birsortzeko easter-egia barne hartzen ditu. `setHref` eta `$i18n` bidez helbide helburua eta hizkuntza bere tokian alda daitezke.

## Konexio-puntuak

Gune estatikoetarako, etxeko orriaren helbidea igortzea nahikoa da. Orri bakarreko aplikazioek itzulketa-eragiketak bere gain hartu behar badituzte, eman `onHome(href, event)` funtzioa. Hizkuntza aldatu ondoren, deitu `setHref(next)`; itzuliko deialdiak helbide berria jasoko du. Okerren orritik irtetean, deitu `unmount()`.

## Erabilera-adibidea

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parametroak eta itzulketak

- `dom`: muntatzeko helburuko kontainer-elementua
- `home_href`: hasierako orrira bueltatzeko estekaren helbidea; balio lehenetsia `'/'` da
- `onHome(href, event)`: aukeran, itzulerako botoia klikatzean deitzen den callback-a (PJAX bidezko nabigazioetan ohikoa)
- Itzulitako balioa `[setHref, unmount]`: `setHref(next_href)`-k itzulerako botoiko esteka eguneratzen du; `unmount()`-ek animazioaren zikloa, laserra/koadro-geruza garbitzen ditu eta osagaia suntsitzen du
