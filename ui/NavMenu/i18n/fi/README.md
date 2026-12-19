# NavMenu responsiivinen yläosan navigointivalikko

Työpöytänäytöllä esitetään vaakasuunnassa toisistaan riippumattomat lasikapselimuotoiset navigointilinkit (käytetään uudelleen `Btn`-komponentin `.BtnP`-tyyliä, joka on saman korkuinen ja saman tunturin kuin oikealla oleva `.BtnC`; aktiivinen kohta `.A` tunnistetaan sisäänpäin painuneesta varjostuksesta). Kun näkymän leveys on `<= 700px`, linkit taitetaan automaattisesti pyöreäksi hampurilaisnappulaiksi. Ensimmäisen napsautuksen yhteydessä sivulaatikkonavigointi `ui/Side` ladataan tarvittaessa. Ratkaisu tukee myös asteittain hydratoituvaa staattisesti suoritettua HTML:n `<a>`-linkkilistaa.

## Integrointi

Liitä komponentti kutsumalla `NavMenu(dom, pop_dom?, onPick?)`, jolloin palautetaan `[init, setActive, unmount]`. `init(items, active?)` asettaa samanaikaisesti linkkilistan ja aktiivisen sivun. Jokaisen kohdan tarvitsee sisältää vain `[label, href]`. Aktiivisena sivuna voidaan käyttää joko linkin osoitetta tai indeksinumeroa alkaen 0:sta; jos arvo jätetään pois, käytetään edellistä valintaa. Aktiivisen sivun vaihto erikseen tapahtuu `setActive(key)`-funktiolla.

Työpöytänavigointi ja mobiililaatikosto käyttävät yhteistä valinnaista `onPick(href, index, label)`-kutsua, jonka ei tarvitse palauttaa arvoa. Kun takaisinkutsu on määritetty, sovellus vastaa siirtymisestä. Staattisessa navigoinnissa `navMenuHydrate` sitoo olemassa olevat linkit, ja purkamisen yhteydessä kutsutaan palautettua siivousfunktiota.

## Käyttö

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Asiakaspään renderöinti
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Etusivu', '/zh/'],
  ['Dokumentointi', '/zh/doc/dev'],
  ['Komponentit', '/zh/ui/']
], '/zh/')

// SSG:n staattinen HTML ja asteittainen hydratoituminen (säilyttää SEO:n kannalta suorat <a>-tagit)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Ominaisuudet

- Työpöytänäytön `.NavList > .NavLink.BtnP`-linkit ja mobiilinavigaation sivulaatikon `.NavDrawer > .NavLink`-linkit jakavat saman tilan.
- Työpöytänäytön linkkityyli perustuu kokonaan `.BtnP`-tyyliin, eikä linkkeihin lisätä erillistä kehystä. Niiden vasen reuna on samalla linjalla sivuston sisällön `.PageW` kanssa, joten negatiivista marginaalia ei tarvita kompensointiin.
- Tukee SSG:n esirenderöityä suoraa lähtöä ja web-asiakaspään renderöintiä

## Parametrit ja viennit

- Oletusvienninä on `NavMenu(dom, pop_dom = null, onPick = null)`, joka palauttaa `[init, setActive, unmount]`. `pop_dom` on mobiililaatikoston kiinnityskonttaineri; jos se jätetään pois, käytetään valikon juurisolmuketta.
- `init(items, active = edellinen valinta)` asettaa linkkilistan ja aktiivisen kohdan. Jokainen kohta on muotoa `[label, href]`, ja `active`-parametrina voidaan käyttää joko linkin osoitetta tai indeksinumeroa alkaen nollasta.
- `setActive(indexOrHref)` päivittää aktiivisen kohdan ja sulkee mobiililaatikoston. `onPick(href, index, label)` kutsutaan työpöydällä tai laatikostossa tapahtuvan napsautuksen yhteydessä; aktiivinen kohta on jo päivitetty ennen kutsua, ja alkuperäinen siirtyminen estetään.
- Nimetty vienninä `navMenuHydrate(root, pop_dom = $root(), onPick = null)`: ottaa haltuunsa esirenderöidyn `.NavMenu`-komponentin. `pop_dom` on oletusarvoisesti sivun juurisolmuke, ja funktio palauttaa purkutoiminnon. Jos nappula tai lista puuttuu, palautetaan tyhjä toimintofunktio.
