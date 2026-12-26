---
publish: false
---

# Kristall-UFO:n och bågbanestrider

Indiespelet visar fem UFO:n. Dra striden för att rikta, håll in för att avfyra. Varje träff drar av en energiruta och UFO:n undviker i sidled.

```js
const game = Captcha3d(stage, field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- `field` är 5761 bytes data som genereras av frågeänden och innehåller rörelsens initiala fas samt växelvis lagrad mönsterljusstyrka. Komponenterna har ingen kontakt med rätt svar, legendor eller nätverket.
- `onBreak(commands, input, x, y)` tar emot en logg över åtgärder, indatatyp och träffposition. Koordinatsystemet är 1000 × 1200. Vid tidsutgång anropas `onExpire()`. Endast ett av de två resultaten utlöses.
- `setActive(false)` släpper knapptryckningar och stoppar renderingen, men tiden fortsätter att gå. Avregistrering sker med `drop()`.
- WebGPU hanterar nebulosan, kristallreflektioner och UFO-höljen. Vid reducerade dynamiska effekter, enhetsförlust eller frånvaro av WebGPU behålls plana UFO:er, mönster och samma interaktioner.
- Texterna tillhandahålls av komponentordlistan. Glidskinnen och instruktionerna delar samma horisontella mittpunkt. Vid språkbyte uppdateras text, tillgänglighetsnamn och nedräkningssiffror på plats.
