# Pyöreä sumeilasin palautuspainike

Pyöreä sumeilasin palautuspainike, joka vastaa globaalien työkalupainikkeiden määrittelyjä ja tukee linkkisiirtymiä sekä mukautettuja napsautuskutsuja.

## Käyttöesimerkki

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametrit ja palautusarvot

- `dom`: kiinnityksen isäntäsolmu
- `href`: siirtymälinkin osoite, oletuksena `'/'`; tyhjällä merkkijonolla renderöidään napsautettavaksi painikkeeksi
- `onTap(e)`: valinnainen napsautuskutsu
- Palautusarvo: `unmount()`-siivousfunktio, joka poistaa solmun ja vapauttaa tapahtumat sekä kielitilaukset
