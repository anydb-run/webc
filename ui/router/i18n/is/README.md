# Rótun og síðuskipti hjá notandanum

Settu upp rótunina með fjórum nauðsynlegum föllum. Eftir að hafa stillt valfrjálsar hegðunir, kalliðu `mount(main)` til að binda aðalgeymirinn og hefja að skera tengla á vefnum.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Fjögur nauðsynleg föll

- `routeParse(pathname, hash)` skilar `[lang, out, hash, canonicalPath?]`, sem í röð tákna tungumál, síðutákn, ákera og staðlaða slóð.
- `pageLoad(lang, out, signal)` sækir gögn síðunnar og skilar `[RT_OK, page_li, side_li?]`. Ef síða finnst ekki skilar hún `[RT_NOT_FOUND, page_li]`, og við netbilun skilar hún `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` hleður sjónarhluta, þar sem `is_nf` segir til um hvort um 404-síðu sé að ræða.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` festir sjónarhlutann og getur skilað falli til að losa núverandi síðu.

## Valfrjálsar hegðunir

- `setKeepScroll(['ui/index'])` tilgreinir lista yfir síður sem rúllustað er vistuð fyrir, skilið út frá síðutáknum. Þegar farið er frá síðunni er rúllustað vistað út frá slóð og fyrirspurnarstikum, og þegar snúið er með venjulegum tengli er hún endurheimtuð strax eftir að sjónin hefur verið fest. Við tengla með ákera er fyrst farið til markstaðarins, en í vafranum þegar farið er aftur eða fram er samt endurheimtað sú staða sem var við brottförina.
- `setSkip(prefix_li)` setur fram slóðarforskeyti sem skal sleppt. `setHashRoute(true)` er notað fyrir ákerrótun án nettengingar. `setCache(false)` og `setPrefetch(false)` slökkva á vistun síða og forskynjun við yfirferð, í þeirri röð.
- `setOnStart(fn)` keyrir `fn(url)` áður en beiðni er send og getur skilað falli sem stöðvar hleðslu. `setInitialCleanup(fn)` veitir losunarlogík fyrir upphafssíðuna.
- `setOnSwap(fn)` keyrir `fn(page_li, side_li, route_li, is_nf, signal)` áður en sjón er skipt út. `setOnDone(fn)` keyrir `fn(url, canonicalPath, hash, is_nf)` þegar allt er lokið. `setOnError(fn)` tekur við `fn(url, err)`.

## Aðgerðir á síðum

`go(url, force?)` hefur af stað leiðsögn, `curState()` les núverandi stöðu og `cacheClear()` eyðir vistuninni. Þegar farið er úr forritinu er `unmount()` kallað, sem stöðvar beiðnir sem eru í vinnslu, fjarlægir hlustanir og losar núverandi síðu.
