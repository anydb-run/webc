# Pyöreä sumeilasin palautuspainike

Pyöreä sumeilasin palautuspainike, joka vastaa globaalien työkalupainikkeiden määrittelyjä ja tukee linkkisiirtymiä sekä mukautettuja napsautuskutsuja.

## Liittämisen avainkohdat

Vain linkin kohdalla riittää välittää `Back(dom, href)`. Kun yhdistetään reititykseen, välitä lisäksi `onTap(event)` – komponentti estää linkin oletussiirtymän ja takaisinkutsu määrää, mihin siirrytään. Pelkälle painikkeelle annetaan tyhjä osoite. Kun navigaatio poistetaan, kutsu palautettua purkufunktiota.

## Käyttöesimerkki

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametrit ja palautusarvot

- `dom`: kiinnityksen isäntäsolmu
- `href`: siirtymälinkin osoite, oletuksena `'/'`; tyhjällä merkkijonolla renderöidään napsautettavaksi painikkeeksi
- `onTap(e)`: valinnainen napsautuskutsu
- Palautusarvo: `unmount()`-siivousfunktio, joka poistaa solmun ja vapauttaa tapahtumat sekä kielitilaukset
