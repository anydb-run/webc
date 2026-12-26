# Tekstin kirjasinkoon automaattinen mukautus

Käyttää offscreen-kankaan mittausta ja dynaamista ohjelmointia rivinvaihtoihin sekä laskee automaattisesti tasapainoisimman ja säiliön leveyteen parhaiten sopivan kirjasinkoon ilman DOM-reflow'ta.

## Integroinnin pääkohdat

Oletusvienti `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Palauttaa `[sync, stop]`. Kun `prop` annetaan, arvo kirjoitetaan määritettyyn CSS-muuttujaan (esim. `'--hero-size'`); jos se jätetään pois, kirjoitetaan suoraan `fontSize`.

Komponentti laskee välittömästi kerran asennettaessa ja käyttää `dom/resize.js`:n `watchLayout`-toimintoa seuraamaan samanaikaisesti `ResizeObserver`ia, `document.fonts.ready`-tilaa ja `loadingdone`-tapahtumaa; tekstin tai kielen vaihtuessa kutsutaan `sync()`-funktiota päivittämään sisältö. Jos sisältö on tyhjä tai kontin leveys on `0`, päivitys ohitetaan. `stop()`-funktion kutsu irrottaa kuuntelut ja poistaa kirjoitetut inline-tyylit tai muuttujat.

Pelkkä algoritmisisääntulo `ui/textFit/fit.js` ei riipu DOMista, ja se voidaan tuoda erikseen sekä käyttää uudelleen testeissä tai build-vaiheessa.

## Käyttöesimerkki

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Käynnistä manuaalisesti tekstin muututtua
sync()
// Siivoa komponentin poiston yhteydessä
stop()
```

## Parametrit ja paluuarvot

- `el`: tekstielementti, jonka kirjasinkoon pitää mukautua
- `min_size = 16`: pienin kirjasinkoko (px)
- `max_size = 26`: suurin kirjasinkoko (px)
- `prop = ''`: kohde-CSS-muuttujan nimi; jos tyhjä, kirjoitetaan kohteeseen `el.style.fontSize`
- `max_lines = 4`: sallittu enimmäisrivimäärä
- Palauttaa `[sync, stop]`: manuaalinen uudelleenlaskentafunktio ja idempotentti siivousfunktio
