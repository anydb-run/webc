# Asiakkaspään reititys ja sivun vaihto

Alusta reititys neljällä välttämättömällä funktiolla. Kun valinnaiset toiminnot on asetettu, kutsu `mount(main)` sitomaan pääsäiliöön ja ohjaamaan sisäiset linkit.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Neljä välttämätöntä funktiota

- `routeParse(pathname, hash)` palauttaa `[lang, out, hash, canonicalPath?]` – kieli, sivun tunniste, ankkuri ja kanoninen polku.
- `pageLoad(lang, out, signal)` hakee sivun tiedot ja palauttaa `[RT_OK, page_li, side_li?]`. Kun sivua ei löydetä, palautetaan `[RT_NOT_FOUND, page_li]`; verkkovirheen tapauksessa palautetaan `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` lataa näkymän moduulin, jossa `is_nf` osoittaa onko kyseessä 404-sivu.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` kiinnittää näkymän ja voi palauttaa sivun purkufunktion.

## Valinnaiset toiminnot

- `setKeepScroll(['ui/index'])` määrittää luettelon sivuista, joiden vierintätila muistetaan sivun tunnisteen perusteella. Poistettaessa vierintätila tallennetaan polun ja kyselyparametrien perusteella; tavallisilla linkeillä palattuaan tila palautetaan heti näkymän kiinnittämisen jälkeen. Ankkurilla varustetut linkit ohjataan kohdeosan alkuun ensin, ja selaimen eteen- ja taakseen navigoinnissa palautetaan poistettaessa tallennettu tila.
- `setSkip(prefix_li)` asettaa ohitettavat polun etuliitteet. `setHashRoute(true)` käytetään offline-ankkuriin perustuvaan reititykseen. `setCache(false)` ja `setPrefetch(false)` poistavat sivun välimuistin ja hoveri-esilatauksen käytöstä.
- `setOnStart(fn)` suorittaa `fn(url)` ennen pyyntöä ja voi palauttaa latauksen pysäyttämisen viestinnän funktion. `setInitialCleanup(fn)` tarjoaa alkuperäisen sivun purkutilan logiikan.
- `setOnSwap(fn)` suorittaa `fn(page_li, side_li, route_li, is_nf, signal)` ennen näkymän vaihtamista. `setOnDone(fn)` suorittaa `fn(url, canonicalPath, hash, is_nf)` valmistuessa. `setOnError(fn)` vastaanottaa `fn(url, err)`.

## Sivun toiminnot

`go(url, force?)` käynnistää navigoinnin, `curState()` lukee nykyisen sijainnin ja `cacheClear()` tyhjentää välimuistin. Kun poistutaan sovelluksesta, kutsutaan `unmount()`, joka keskeyttää käynnissä olevat pyynnöt, poistaa kuuntelijat ja purkaisee nykyisen sivun.
