# 404-virhesivun komponentti

Keskitetty 404-viesti ja nestemäistä lasia muistuttavan pienen henken interaktiivinen komponentti, joka sisältää silmien seuraamisen, vihaisen laserlaukaisun sekä napsautusaktivoinnilla tapahtuvan räjähdyksen ja uudelleensyntyvän salatusen yllätyksen. Tukee kohteena olevan osoitteen ja kielen paikan päällä vaihtamista `setHref`- ja `$i18n`-toimintojen avulla.

## Käyttöesimerkki

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parametrit ja palautusarvot

- `dom`: Liitettävä kohdekonteineri-elementti
- `home_href`: Palautuslinkin osoite etusivulle, oletusarvo `'/'`
- `onHome(href, event)`: Valinnainen palautuspainikkeen napsautuksen kaappaava palautuskutsu (käytetään usein PJAX-siirtymissä)
- Palautusarvot `[setHref, unmount]`: `setHref(next_href)` päivittää palautuspainikkeen linkin, ja `unmount()` siivoaa animaation toistamisen, laser- ja canvas-kerrokset sekä tuhoaa komponentin
