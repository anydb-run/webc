# Vuosittain ryhmiteltyjen päivämääräkorttien aikajanavigointi

Bloggauslistojen ja versiopäivitysten vuosikohtaiset päiväyskorttilistat; työpöydällä kiinnittyvä sivupalkki, kapeilla näytöillä (`<= 860px`) tavallinen sivun levyinen lista. Tukee CSR-renderöintiä ja SSG-staattista hydrataatiota.

## Integroinnin avainkohdat

Aikajana käyttää ryhmiteltyä luetteloa tietolähteenä. Kun `onPick(href, name)` välitetään, sovellus hoitaa siirtymän. `init(title, group_li)` päivittää synkronisesti otsikon, vuosiryhmät ja kokonaismäärän. `setActive(indexOrHref)` päivittää yksittäisen nykyisen kohdan. Staattisella sivulla riittää kutsua `timelineHydrate(root)` ottamaan tunnisteiden suodatus haltuunsa.

## Käyttöesimerkki

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blogi', [
  ['2026', [['Moottorijulkaisu', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Portaallinen staattisen DOMin hydrataatio (kiinnitä tagialasvetovalikko suodattimeksi)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametrit ja exportit

- `Timeline(dom, onPick = null, extraRender = null)` palauttaa `[init, setActive, unmount]`.
- `init(title, group_li)` päivittää otsikon, ryhmät ja määrän. Kukin ryhmä on muotoa `[vuosi, artikkeliluettelo]`, ja kukin artikkeli muotoa `[otsikko, päivämäärä, linkki, valittu, ISO-päivämäärä]`. Linkki on oletusarvoltaan tyhjä merkkijono, valinta oletusarvoltaan epätosi, ja jos ISO-päivämäärä jätetään pois, käytetään näkyvää päivämäärätekstiä.
- `setActive(indexOrHref)` päivittää nykyisen kohdan nollasta alkavan indeksin tai linkin osoitteen perusteella. Kun `onPick(href, name)` välitetään, kortin napsautus estää selaimen oletussiirtymän ja kutsuu takaisinkutsua; takaisinkutsun palattua sovellus päättää navigoinnista.
- `extraRender(act)` vastaanottaa ensimmäisen liitännän yhteydessä toimintoalueen solmun; siihen voi lisätä painikkeita tai komponentteja, ja funktio palauttaa siivousfunktion.
- Nimetty vienti `timelineHydrate(root)`: hydratoi SSR:n suoraan tuottaman `.TagFilter`-pudotusvalikon `ui/TagFilter`-komponentiksi, piilottaa kortin `data-tag`-arvon perusteella kortit, jotka eivät vastaa arvoa, sekä tyhjät vuodet, ja palauttaa purkufunktion.
