# Traka s gumbima prilagodljivih ikona

Pokrenite `webc add DropBar`. Traka s gumbima redom prikazuje jedan redak kružnih ikona. Kada nema dovoljno prostora, na posljednjem mjestu prikazuje se trokutasti gumb; klikom se otvara [DropGrid](https://webc.site/zh/ui/DropGrid). Nakon što se spremnik proširi, dodatni gumbi vraćaju se u redak.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Više načina prijave', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` prima spremnik, popis `[povratna funkcija, razred ikona]` i opcionalni razred stila trake. Stil ikona poput `.Google > .Ico` primjenjuje se i na ikone u retku i na one u ploči.
- `init(title, label_li, aria_li?)` postavlja naziv za čitač zaslona za gumb za proširenje, tekst ploče i opcionalni tekst za čitač zaslona za gumb u retku. Ako se treći argument izostavi, ponovno se koristi tekst ploče.
- `unmount()` prekida praćenje promjena veličine, zatvara iskačući sloj i uklanja gumbe.
