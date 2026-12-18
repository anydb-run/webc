# Vieritä alas piilota, vieritä ylös näytä

Seurataan vierityskontrollerin liikkeen suuntaa ja tärinänsuojakynnyksen perusteella piilotetaan tai näytetään navigointipalkki tai kiinteä työkalupalkki.

## Käyttöesimerkki

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parametrit ja palautusarvot

- `scroll_view`: vierityksen seurantaan käytettävä elementti
- `onChange(hide)`: tilanmuutoksen kutsufunktio, vierittäessä alas välitetään `true`, vierittäessä ylös välitetään `false`
- `offset = 48`: yläreunan turvakynnys, jos vieritysetäisyys ei ylitä tätä arvoa, elementti näytetään aina
- `delta = 6`: tärinänsuojan askelkynnys, suodattaa pienet tärinät ja estää välkkeyden
- Palauttaa siivousfunktion `unmount()`, jolla vieritysseuranta poistetaan käytöstä
