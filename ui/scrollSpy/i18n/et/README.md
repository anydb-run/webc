# Kerimisel ankurite esiletõstmise jälgimine

Kergepuhuline puhtal JS-il põhinev kerimise jälgija, mis arvutab reaalajas vaateaknas või keritavas konteineris parajasti loetava pealkirja indeksi ja juhib külgsamba sisukorra automaatset esiletõstmist; pakub lisaks pealkirjade automaatse skaneerimise tööriista `spyScan`.

## Ühenduse võtmepunktid

Edastage lugemisjärjekorras paigutatud pealkirjasõlmed ja `onActive(index, el)`. Sidumisel sünkroonitakse kohe praegune element, hiljem kutsutakse tagasi ainult siis, kui aktiivne element muutub. Põhiteksti ümberehitamise järel eemaldatakse kõigepealt vana kuulaja ja seejärel sidutakse uuesti uue pealkirjade loendiga.

## Kasutusnäide

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parameetrid ja eksport

- Vaikeeksport `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` on fikseeritud elementide massiiviks, jälgib `scroll_view` kerimissündmust ja kutsub elementide indeksite muutumisel tagasi `onActive(idx, el)`, tagastades puhastusfunktsiooni `unmount()`
- Nimetatud eksport `spyScan(container, sel = 'h2[id], h3[id]')`: skaneerib konteineris `id`-ga pealkirjaelemente, tagastab `[[id, text, level, el], ...]`
