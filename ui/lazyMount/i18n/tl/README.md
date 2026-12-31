# Mga Module na Asynchronous Mounting at Retry Loader

Ipagpakita agad ang [Load](../Load/) kapag naglo-load; kung mabigo, ipakita ang button para subukang muli. Pagkatapos i-unload, babalewalain ang mga resultang huli nang dumating.

## Mga pangunahing punto sa pag-integrate

Ang mga kinakailangang parameter ay ang host at ang `loader(signal)`. Ibabalik ng loader ang isang module; ang default function ng module ay tumatanggap ng host at maaaring magbalik ng function para sa pag-unload. Matapos ang matagumpay na pag-load o pagpapakita ng button para subukang muli, isasagawa rin ang opsyonal na `onReady()`. Nagbibigay ang `errTextGet()` ng teksto para sa muling pagsubok. Pagkatapos tawagin ang function para sa pag-unload, hindi na ikakabit ang mga module na huli nang dumating.

## Halimbawa ng Paggamit

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Nabigo ang pag-load, i-click para subukang muli'
)
```

## Mga Parameter at Return Value

- `host`: Ang container node para sa mounting
- `loader`: Isang module loading function na nagre-return ng Promise `() => import(...)`, na kailangang mag-default export ng `(dom) => unmount`
- `onReady`: Opsyonal na completion callback (na-trigger pagkatapos ng matagumpay na mounting o pag-render ng retry button)
- `errTextGet`: Opsyonal na function para makuha ang error text `() => string`
- Nagre-return ng `unmount()` cleanup function, na kinakansela ang hindi pa tapos na pag-load at nag-u-unmount sa mga na-mount nang child view

## Sabay na pag-load ng module at data

Ang `lazyView(host, load, render, failed?, onReady?, target?)` ay nagpapakita ng estado ng paghihintay sa isang dedikadong container. Sa bawat pagsubok, ipinapasa ang bagong `AbortSignal` sa `load`. Kapag naging matagumpay, tinatawag ang `render(result)`, na maaaring magbalik ng function para sa paglilinis. Kung kailangan ng custom na button para sa muling pagsubok, ipasa ang `failed(button, host)`. Tinutukoy ng `target` ang node na mamarkahan bilang busy.

Tawagin ang `lazyDialog(card, load, render, failed?)` sa loob ng render callback ng [Box](../Box/); agad nitong ifo-focus ang popup at mamarkahan ito ng `aria-busy`. Ibigay ang ibinalik na function para sa paglilinis sa popup, para makansela ang request kapag isinara ito.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```

## Mount ayon sa pangangailangan sa loob ng kasalukuyang nilalaman

`lazyCached(host, un_li, [load, peek], render)` ay ginagamit kasama ng [preload](../preload/). Kapag mayroon nang cache, synchronous ang pag-render; sa unang pag-load, ipapakita ang progreso sa isang pansamantalang node. Kapag nabigo ang pag-load at i-click ang retry, tatawagin ulit ang load function. Ilagay ang cleanup function ng sub-view sa parehong `un_li` para sabay na pakawalan kapag umalis sa page. Kung hindi kailangan ang synchronous na pagbasa sa cache, maaaring direktang gamitin ang `lazySlot(host, un_li, load, render)`.

## Sabay-sabay na Pag-load

`lazyGroup(host, un_li, load_li, render)` sabay-sabay na tumatawag sa bawat load function at magagamit ng iisang loading prompt. Kapag handa na ang lahat ng resulta, tinatanggap ng `render` ang array ng resulta ayon sa orihinal na pagkakasunod-sunod. Kapag sabay-sabay na nagsimulat ang lahat ng load function, agad na nagre-render. Kapag nabigo ang isang item, maaaring subukang muli ang buong grupo; kasama ang [loadCached](../preload/), maaaring muling gamitin ang mga matagumpay na resulta. Kapag naka-unmount, binabalewala ang mga huling dumating na resulta.

Ang huling opsyonal na parameter ng `lazyCached` at `lazySlot` na `progress` ay may default na `true`. Para sa mga karagdagang nilalaman na hindi nakakaapekto sa pangunahing operasyon, maaaring ipasa ang `false` upang alisin ang loading prompt; ipapakita pa rin ang retry button kapag nabigo.
