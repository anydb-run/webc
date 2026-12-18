# Kattoon kiinnittyvä mattapintainen sivupalkin navigointivalikko

Saumaton nestemäisen lasin tyylinen kattoon ja sivulle sijoitettu navigointipaneeli (ilman ulkoista varjoa) mukautuu sujuvasti yläpuolisen navigointipalkin katoamiseen ja näkyviin tulemiseen `var(--nav-top, 68px)`-muuttujan avulla, määrittää sijainnin ja rajoittaa näkyvän alueen korkeutta. Paneelissa on sisäänrakennettu otsikkorajaviiva, monitasoinen sisennys (`.L3`) sekä nykyisen tilan vasemmalla puolella näkyvä sininen merkkiviiva. Se tukee dynaamista CSR-renderöintiä ja asteittaista SSG-hydraatiota.

## Käyttöesimerkki

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dokumentointi',
  [
    ['Pika-aloitus', '#start', true],
    ['Hakemistorakenne', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Asteittainen hydraatio staattisesti renderöityyn DOMiin
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametrit ja viennit

- Oletusvienninä `Menu(dom, title, item_li, onPick)`: kohde on muotoa `[label, href, active, level]`, palauttaa `{ setItems, setActive, setTitle, unmount }`
- Nimetty vienninä `menuHydrate(root, onPick)`: ottaa suoraan haltuunsa ennakko-renderöidyn `.Menu`-solmun, palauttaa `[setActive, unmount]`
