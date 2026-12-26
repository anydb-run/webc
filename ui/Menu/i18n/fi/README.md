# Kattoon kiinnittyvä mattapintainen sivupalkin navigointivalikko

Saumaton nestemäisen lasin tyylinen kattoon ja sivulle sijoitettu navigointipaneeli (ilman ulkoista varjoa) mukautuu sujuvasti yläpuolisen navigointipalkin katoamiseen ja näkyviin tulemiseen `var(--nav-top, 68px)`-muuttujan avulla, määrittää sijainnin ja rajoittaa näkyvän alueen korkeutta. Paneelissa on sisäänrakennettu otsikkorajaviiva, monitasoinen sisennys (`.L3`) sekä nykyisen tilan vasemmalla puolella näkyvä sininen merkkiviiva. Se tukee dynaamista CSR-renderöintiä ja asteittaista SSG-hydraatiota.

## Yhdistämisen tärkeimmät kohdat

Syötä vain `[label, href, active, level]`-luettelo, niin linkkien alkuperäinen toiminta säilyy. Kun tarvitaan sivustonsisäistä navigointia, syötä `onPick(href, index, label)`. Valittu kohta päivitetään ensin. Olemassa oleva staattinen valikko voidaan sitoa suoraan `menuHydrate`-toiminnolla. Poiston yhteydessä kutsu vastaavaa siivousfunktioa.

## Käyttöesimerkki

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Dokumentit', [
  ['Pika-aloitus', '#start', true],
  ['Hakemistorakenne', '#tree', false, 3]
])

// Asteittainen hydraatio staattisesti renderöityyn DOMiin
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametrit ja viennit

- `Menu(dom, onPick = null, cls = '')` liittää sivupalkin ja palauttaa `{ root, init, setActive, unmount }`. `cls` lisätään juurisolmun luokkaan.
- `init(title, item_li)` päivittää synkronisesti otsikon ja linkkiluettelon. Jokainen kohta on muotoa `[label, href, active?, level?]`. Jos `level` on suurempi kuin 2, käytetään `.L3`-tyyppisiä sisennysluokkia; jos se jätetään pois, kohtaa käsitellään ensimmäisen tason kohtana. Kun otsikko on tyhjä merkkijono, otsikkorivi piilotetaan.
- `setActive(indexOrHref)` päivittää nykyisen kohdan nollasta alkavan indeksin tai linkin osoitteen perusteella ja vierittää sen näkyville.
- Kun `onPick(href, index, label)` on määritetty, linkkiä klikattaessa päivitetään ensin nykyinen kohta, estetään alkuperäinen siirtyminen ja kutsutaan palautustoiminto. Sovellus päättää navigoinnista sen jälkeen, kun palautustoiminto on palauttanut.
- Nimetty vienti `menuHydrate(root, onPick = null)`: ottaa suoraan haltuunsa ennakko-renderöidyn `.Menu`-solmun ja palauttaa `[setActive, unmount]`. Jos solmusta puuttuu `.MenuList`, palautetaan tyhjä toimintofunktio.
