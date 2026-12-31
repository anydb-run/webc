# Asinkrona modul-muntado kaj reproviga ŝargilo

Ŝarĝante tuj montru [Load](../Load/), malsukcese montru reprovbutonon. Post malŝargado, malfruaj rezultoj estos ignorataj.

## Ĉefaj integriĝpunktoj

Obligaj parametroj estas la gastiganto kaj `loader(signal)`. La ŝargilo returnas modulon, kies defaŭlta funkcio ricevas la gastiganton kaj povas returni malŝargan funkcion. Post sukcesa ŝargado aŭ montrado de la reprovbutono, la opcia `onReady()` estos plenumita. `errTextGet()` provizas la reprovtekston. Post alvoko de la malŝarga funkcio, malfruaj moduloj ne plu estos montitaj.

## Ekzemplo de uzo

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Ŝargado malsukcesis; klaku por provi denove'
)
```

## Parametroj kaj valoro de reveno

- `host`: la munta ujo-nodo
- `loader`: modul-ŝarga funkcio kiu returnas Promise-on `() => import(...)`, kiu devas defaŭlte eksporti `(dom) => unmount`
- `onReady`: opcia kompletiga revokfunkcio (lanĉata post sukcesa muntado aŭ post rendrado de la reproviga butono)
- `errTextGet`: opcia funkcio por akiri la eraran tekston `() => string`
- Returnas la purigan funkcion `unmount()`, kiu nuligas nekompletigitan ŝargadon kaj malŝargas la jam muntitajn subrigardojn

## Samtempa ŝargado de moduloj kaj datumoj

`lazyView(host, load, render, failed?, onReady?, target?)` montras atendostaton en dediĉita ujo. Ĉiu provo transdonas novan `AbortSignal` al `load`. Post sukceso alvokiĝas `render(result)`, kiu povas returni purigan funkcion. Por personecigita reprovbutono transdonu `failed(button, host)`. `target` specifas la nodon markitan kiel okupatan.

Alvokante `lazyDialog(card, load, render, failed?)` en la rendera revenkampo de [Box](../Box/), la dialogo tuj estas fokusita kaj `aria-busy` estas markita. Transdonu la returnitan purigan funkcion al la dialogo, por ke la peto estu nuligita ĉe fermo.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```

## Laŭbezone monti en la ekzistantan enhavon

`lazyCached(host, un_li, [load, peek], render)` uzeblas kune kun [preload](../preload/). Kiam kaŝmemoro jam ekzistas, ĝi renderas sincrone; dum la unua ŝarĝado, ĝi montras progreson en provizora nodo. Post ŝarĝa fiasko, alklako por provi denove ree vokas la ŝarĝan funkcion. Metu la purigan funkcion de la subvido en la saman `un_li`, por ke ĝi libereigiĝu kune ĉe la foriro de la paĝo. Kiam ne bezonas sincrone legi kaŝmemoron, oni povas rekte uzi `lazySlot(host, un_li, load, render)`.

## Paralela ŝarĝo

`lazyGroup(host, un_li, load_li, render)` simultane alvocas ĉiujn ŝarĝofunkciojn, dividante ununuan ŝarĝindikon. Kiam ĉiuj rezultoj pretas, `render` ricevas la rezultaron laŭ la originala ordo. Se ĉiuj ŝarĝofunkcioj sinkrone returnas, la renderigo okazas rekte. Post malsukceso de iu elemento, la tuta grupo povas esti denove provita; kun [loadCached](../preload/) oni povas reuzi jam sukcesitajn rezultojn. Post malŝarĝo, malfruj rezultoj estas ignoritaj.

La lasta elekebla parametro `progress` de `lazyCached` kaj `lazySlot` defaŭte estas `true`. Por aldona enhavo, kiu ne influas la ĉefan operacion, oni povas transdoni `false` por forigi la ŝarĝindikon; je malsukceso la butono por reprovo restas videbla.
