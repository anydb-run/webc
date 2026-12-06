# Läpinäkyvä kelluva kattoon kiinnittyvä navigointipalkki

Läpinäkyvä, reunukseton navigointipalkki molemminpuolisilla paikoilla. Palkki kätkeytyy automaattisesti, kun vierityskontainera vieritetään alaspäin, ja palautuu näkyviin ylöspäin vieritettäessä.

## Käyttöesimerkki

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parametrit ja palautusarvot

- `dom`: kiinnityskohde-solmu
- `scroll_view`: valinnainen vieritystä seuraava kontainer. Kun se annetaan, alaspäin vieritys kätkee ja ylöspäin vieritys näyttää palkin
- Palauttaa `[left, right, unmount]`: vasemman ja oikean paikan kontainerit sekä purkamiseen käytettävä siivousfunktio
