# Yläpalkin ulkoisten linkkien valikko

Pidä koodin tallennusalusta, sosiaalisen median tilit tai muut ulkoiset linkit saman painikkeen alla. Jokainen linkki avautuu uudessa välilehdessä, ja osoitteen voi kopioida selaimen oikean painikkeen valikosta.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` näyttää linkit annetussa järjestyksessä. Jokainen kohta on muotoa `[avainnimi, osoite]`. Anna luotettavia HTTP- tai HTTPS-osoitteita.
- Tyhjä luettelo ei näytä painiketta. Jos luettelossa on vain yksi linkki, kuvaketta napsauttamalla linkki avautuu suoraan. Useiden linkkien kohdalla painiketta napsauttamalla tai nuoliavaimilla valitsemalla valikko avautuu. Valitse linkki nuoliavaimilla ja avaa se Enter-avaimella. Esc-avain sulkee valikon ja palauttaa kohdistimen painikkeelle.
- `github` ja `atomgit` sisältävät omat kuvakkeensa ja alustan nimen. Muilla avaimilla käytetään oletuksena ketjukuvaketta ja avainnimeä. Avainnimi toimii myös linkin CSS-luokkana, joten `--link-icon: url('./svg/bsky.svg')` voidaan määrittää esimerkiksi valitsimella `:is(.LinkMenu.bsky, .LinkMenu .bsky)`.
- `$i18n`-kutsupalautuksessa voidaan kutsua `init(valikon_nimi, linkkien_nimien_listaus)`, jolloin nimet päivitetään alkuperäisessä järjestyksessä ja kohdistus säilyy. Jos nimiluettelo jätetään pois, käytetään oletusnimiä. Yhden linkin kohdalla painikkeen nimenä käytetään luettelon ensimmäistä kohtaa.
- `unmount()` sulkee valikon ja poistaa solmun sekä kuuntelijat. Sen voi kutsua useita kertoja.
