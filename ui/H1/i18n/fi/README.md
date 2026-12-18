# Keskitetty kohopainettu liukuvärjätty otsikko

Käytetään sivun yläosassa keskitetyn suuren otsikon ja alaotsikon yhdistelmään. `background-clip: text` -ominaisuus ja Crispin sisävarjo luovat yhdessä selkeän kaiverrusmaisen ilmeen.

## Käyttöesimerkki

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimalistinen monialustainen komponenttikirjasto')
```

## Parametrit ja paluuarvot

- `dom`: isäntäsolmu, johon liitetään
- `title`: pääotsikon teksti
- `brief`: alaotsikon teksti
- Palauttaa `[setTitle, setBrief, unmount]`: otsikon päivitys, esittelytekstin päivitys ja irrotusfunktio
