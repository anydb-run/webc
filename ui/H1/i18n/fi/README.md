# Keskitetty metalliliukuvärinen otsake

Käytetään sivun yläreunassa keskitettynä suuren otsikon ja alaotsikon yhdistelmänä, jossa on hienovarainen metallinen liukuväri ja kevyt esittelytekstin latominen.

## Käyttöesimerkki

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimalistinen monialustainen komponenttikirjasto')
```

## Parametrit ja paluuarvot

- `dom`: isäntäsolmu, johon liitetään
- `title`: pääotsikon teksti
- `brief`: alaotsikon teksti
- Palauttaa `[setTitle, setBrief, unmount]`: otsikon päivitys, esittelytekstin päivitys ja irrotusfunktio
