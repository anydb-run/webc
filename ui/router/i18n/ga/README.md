# Róstadh cliant agus malartú leathanach

Tosaigh an róstadh le ceithre fheidhm riachtanacha. Tar éis na ngníomhartha roghnacha a chumrú, glaoigh ar `mount(main)` chun an príomhchoimeádán a nascadh agus tosú ag gafa na naisc inmheánacha.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Ceithre fheidhm riachtanacha

- Aiseolas a bhaineann `routeParse(pathname, hash)` `[lang, out, hash, canonicalPath?]`, faoi seach: an teanga, sainaithinteoir an leathanaigh, an t-anchar agus an bealach caighdeánaithe.
- Faigheann `pageLoad(lang, out, signal)` sonraí an leathanaigh agus aiseolas `[RT_OK, page_li, side_li?]`. Mura bhfaightear an leathanach, aiseolas `[RT_NOT_FOUND, page_li]`; mura n-éiríonn leis an líonra, aiseolas `[RT_NET_ERR, err]`.
- Luchtaíonn `viewLoad(page_li, is_nf, signal)` an modúl radhairc; seasann `is_nf` do leathanach 404.
- Cuirtear an radharc i bhfeidhm le `viewSwap(main, view, page_li, side_li, route_li, is_nf)`, agus féadtar feidhm díshuiteála an leathanaigh reatha a aith.

## Gníomhartha roghnach

- Sainíonn `setKeepScroll(['ui/index'])` liosta de shainaithintí leathanach a bhfuil gá le suíomh scrollaithe a choinneáil. Nuair a fhágtar an leathanach, sábháiltear an suíomh de réir an bhealaigh agus na gparaiméad fuaire; nuair a fhilltear trí ghnáthnasc, athchuirtear é láithreach tar ép an radhairc a chur i bhfeidhm. I gcás naisc le hanchar, tugtar tosaíocht don sprioc a aimsiú; le haghaidh ar aghaidh agus ar gcúl an bhrabhsálaí, athchuirtear an suíomh a bhí ann nuair a fhágtar an leathanach.
- Socraíonn `setSkip(prefix_li)` réamhshlabhraí bealaí le heisiúint. Úsáidtear `setHashRoute(true)` le haghaidh róstadh anchar as líne. Múchann `setCache(false)` agus `setPrefetch(false)` buafair an leathanaigh agus réamhfhaisnéisú ar shíneadh an luch, faoi seach.
- Ritear `fn(url)` roimh an iarratas le `setOnStart(fn)`; féadtar feidhm a aith chun stop a chur leis an luchtú. Soláthraíonn `setInitialCleanup(fn)` loighic díshuiteála don leathanach tosaigh.
- Ritear `fn(page_li, side_li, route_li, is_nf, signal)` roimh an mhalartú radhairc le `setOnSwap(fn)`. Ritear `fn(url, canonicalPath, hash, is_nf)` tar ép an chríochnaithe le `setOnDone(fn)`. Glacann `setOnError(fn)` `fn(url, err)`.

## Oibríochtaí leathanaigh

Tosóidh `go(url, force?)` ar nascleanúint; léitear an suíomh reatha le `curState()` agus glantar an buafair le `cacheClear()`. Glaoigh ar `unmount()` nuair a fhágtar an feidhmchlár chun iarratais atá ar siúl a chur ar fionraí, na héisteachtaí a bhaint agus an leathanach reatha a dhíshuiteáil.
