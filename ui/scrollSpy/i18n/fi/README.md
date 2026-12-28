# Vieritysankkurin korostuksen seuranta

Kevyt, puhtaasti JS:ään perustuva vieritystunnistin, joka laskee reaaliajassa näkymän tai vierityskontekstin sisällä parhaillaan luettavan otsikon indeksin ja ohjaa sivupalkin sisällysluettelon automaattista korostusta; sisältää myös otsikoiden automaattisen tarkastelutyökalun `spyScan`.

## Yhdistämisen avainkohdat

Syötteenä ovat lukemisjärjestyksessä luetellut otsikkosolmut sekä `onActive(index, el)`. Sidos muodostettaessa nykyinen kohde synkronoidaan välittömästi, ja palautuskutsu kutsutaan myöhemmin vain, kun aktiivinen kohde muuttuu. Kun pääsisältö rakennetaan uudelleen, vanhat kuuntelijat irrotetaan ensin ja uusi otsikkoluettelo sidotaan uudelleen.

## Käyttöesimerkki

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parametrit ja viennit

- Oletusarvoisesti tuodaan ulos `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` on kiinteä elementtitaulukko, joka seuraa `scroll_view`-vieritystapahtumaa. Kun osuvan elementin indeksi muuttuu, `onActive(idx, el)`-palautetapahtuma kutsutaan, ja funktio palauttaa siivousfunktion `unmount()`.
- Nimetty vienti `spyScan(container, sel = 'h2[id], h3[id]')`: tarkastelee kontekstin `id`-ominaisuudella varustettuja otsikkoelementtejä ja palauttaa muotoa `[[id, text, level, el], ...]` olevan taulukon
