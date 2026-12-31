# Automaattisesti järjestäytyvä kuvakevalikko

Suorita `webc add DropGrid`. Pyöreä kolmiopainike avaa kuvakepaneelin, joka sopii työkalupalkkeihin ja kirjautumisikkunoihin. Paneeli valitsee rivien ja sarakkeiden lukumäärän säiliön leveyden, näytön jäljellä olevan tilan ja pisimmän merkinnän perusteella. Viimeinen rivi keskitetään. Jos korkeus ei riitä, paneeli on vieritettävissä.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Lisää toimintoja', ['Kopioi', 'Jaa'])
```

- `DropGrid(dom, item_li, cls?)` järjestää kuvakkeet `dom`-alkion leveyden perusteella. `cls` määrittää käynnistyspainikkeen tyylin; oletusarvo on `BtnC`.
- Jokainen kohde on muodossa `[kutsutoiminto, kuvakkeen luokkanimi]`, ja kuvake määritetään valinnalla `.CopyIcon > .Ico`. `init(title, label_li)` päivittää samanaikaisesti painikkeen luettavan nimen ja valintakohtien tekstit; jo avattu paneeli mitataan uudelleen.
- Nuolinäppäimillä siirretään rivien välille tai vasemmalle ja oikealle, Enter suorittaa valinnan ja Esc sulkee valikon sekä palauttaa kohdistimen painikkeelle. Komponentti käyttää uudelleen [DropMenu](https://webc.site/zh/ui/DropMenu) -komponentin paikannus- ja sulkemislogiikkaa. Kutsu `unmount()` ennen poistoa.
- Jos haluat näyttää osan painikkeista suoraan valikon ulkopuolella, käytä [DropBar](https://webc.site/zh/ui/DropBar) -komponenttia.
