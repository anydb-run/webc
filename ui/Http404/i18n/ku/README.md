# Pêkhateya Rûpela Xeletiya 404

Pêkhateya navendî ya nîşandana 404 û cixabeya piçûk a şûşeya şil a ku bi xebatê tê, bi şopandina çavan, avêtina lazerê ya hêrsbûyî û easter egg-a teqîn û ji nû ve zindîbûnê bi klîkê re tê; bi rêya `setHref` û `$i18n` dikare cihê armanc û ziman li cihê xwe biguherîne.

## Xalên girîng ên girêdanê

Ji bo malperên statîk, tenê navnîşana rûpela sereke bide. Dema ku sepandina yek-rûpelî divê kontrola vegerê bigire, `onHome(href, event)` pêşkêş bike. Piştî guhertina ziman, `setHref(next)` bibêje; ji bîrkirina fonksiyonê navnîşana nû wergire. Dema ji rûpela xeletiyê derketin, `unmount()` bibêje.

## Mînaka Bikaranînê

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parametre û Nirxên Vegerandî

- `dom`: hêmanê konteynerê armancê yê ku pêkhate lê tê girêdan
- `home_href`: navnîşana girêdana rûpela sereke; nirxa wê ya bingehîn `'/'` e
- `onHome(href, event)`: fonksiyona vegerandî ya bijarte ku dikare klîka bişkojka vegerandinê asteng bike (bi gelemperî ji bo veguhastina PJAX tê bikaranîn)
- Nirxa vegerandî `[setHref, unmount]`: `setHref(next_href)` girêdana bişkojka vegerandinê nû dike, `unmount()` jî gera animasyonê, qatên lazerê û canvasê paqij dike û pêkhate ji holê radike
