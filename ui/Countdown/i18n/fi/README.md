# Renkaan takaisinlaskenta

Musta kaari lyhenee ajan kulumisen myötä, ja sen keskellä näytetään jäljellä olevat sekunnit. Sen voi sijoittaa painikkeen tekstin viereen tai käyttää erillisenä elementtinä.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` palauttaa käynnistysfunktion ja purkufunktion. Käynnistyksessä palautuskutsu kutsutaan välittömästi, minkä jälkeen sitä päivitetään kerran sekunnissa. Loppuvaiheessa palautuskutsu kutsutaan arvolla `0` ja rengas piilotetaan.
- `init(seconds, end?)` ottaa vastaan kokonaissekuntimäärän ja valinnaisen päättymisajan aikaleimana millisekunnina. Jos päättymisaika jätetään pois, laskenta alkaa nykyhetkestä. Jo käynnissä olevan takaisinlaskennan palauttamiseen anna alkuperäinen kokonaissekuntimäärä ja päättymisaika; kaari säilyttää nykyisen etenemistason.
- Uusi `init`-kutsu korvaa aiemman laskennan. `init(0)` lopettaa laskennan välittömästi, ja `unmount()` poistaa aikastimen sekä renkaan.
