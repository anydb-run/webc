# Kliendi suunamine ja lehtede vahetamine

Alustage suunamist nelja kohustusliku funktsiooniga. Pärast valikuliste käitumiste määramist kutsuge `mount(main)`, et siduda peamine konteiner ja alustada saidi siselinkide püüdmist.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Neli kohustuslikku funktsiooni

- `routeParse(pathname, hash)` tagastab `[lang, out, hash, canonicalPath?]`, mis vastavad vastavalt keele, lehe määre, ankra ja kanonilise tee.
- `pageLoad(lang, out, signal)` hankib lehe andmed ja tagastab `[RT_OK, page_li, side_li?]`. Kui lehte ei leita, tagastatakse `[RT_NOT_FOUND, page_li]`; võrguviga korral tagastatakse `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` laadib vaate mooduli, kus `is_nf` näitab, kas tegemist on 404-lehega.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` kinnitab vaate ning võib tagastada käesoleva lehe desinstallimise funktsiooni.

## Valikulised käitumised

- `setKeepScroll(['ui/index'])` määrab lehe määre põhjal lehtede nimekirja, mille kerimisasendit tuleb meelde jätta. Lahkumisel salvestatakse asend teel ja päringuparameetritel; tavalise lingi naasmisel taastatakse see kohe pärast vaate kinnitamist. Ankriga lingi korral suunatakse eelkõige sihtasukohta; brauseri edasi- ja tagasinupp taastavad endiselt lahkumise hetke asendi.
- `setSkip(prefix_li)` määrab vahelejäetavate teede eesliited. `setHashRoute(true)` kasutatakse võrguühenduseta ankrisuunamiseks. `setCache(false)` ja `setPrefetch(false)` keelavad vastavalt lehe vahemälu ja hiirega eelallalaadimise.
- `setOnStart(fn)` täidab enne päringut funktsiooni `fn(url)` ja võib tagastada laadimise näidiku peatamise funktsiooni. `setInitialCleanup(fn)` määrab algse lehe puhastamise loogika.
- `setOnSwap(fn)` täidab enne vaate vahetamist funktsiooni `fn(page_li, side_li, route_li, is_nf, signal)`. `setOnDone(fn)` täidab pärast lõpetamist funktsiooni `fn(url, canonicalPath, hash, is_nf)`. `setOnError(fn)` võtab vastu funktsiooni `fn(url, err)`.

## Lehe toimingud

`go(url, force?)` algatab navigeerimise, `curState()` loeb praeguse asukoha, `cacheClear()` tühjendab vahemälu. Rakendusest lahkumisel kutsuge `unmount()`, et katkestada pooleliolevad päringud, eemaldada kuulajad ja desinstallida praegune leht.
