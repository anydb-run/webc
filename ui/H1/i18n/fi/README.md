# Keskitetty kohopainettu liukuvärjätty otsikko

Käytetään sivun yläosassa keskitetyn suuren otsikon ja alaotsikon yhdistelmään. `background-clip: text` -ominaisuus ja Crispin sisävarjo luovat yhdessä selkeän kaiverrusmaisen ilmeen.

## Liittymisen avainkohdat

Kun komponentti on liitetty, kutsu `init(title, brief?)`-funktiota asettaaksesi otsikon ja alaosion synkronisesti. Jos toinen parametri jätetään pois, alaosio tyhjennetään. Kielen vaihdon yhteydessä alkuperäinen solmu säilytetään, ja sivun tuhoutumisen yhteydessä kutsutaan `unmount()`-funktiota.

## Käyttöesimerkki

```js
const [init, unmount] = H1(host)
init('WebC', 'Minaalinen monialustainen komponenttikirjasto')
```

## Parametrit ja paluuarvot

- `dom`: isäntäsolmu, johon liitetään
- `title`: pääotsikon teksti
- `brief`: alaotsikon teksti
- Palauttaa `[init, unmount]`-tuplan, jota käytetään sisällön päivittämiseen ja komponentin purkamiseen.
