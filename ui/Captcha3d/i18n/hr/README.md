---
publish: false
---

# Kristalne letjelice i avioni lukovite putanje

Neovisna igra prikazuje pet letjelica. Povucite avion za nišanjenje, držite za pucanje. Svaki pogodak odbija jednu jedinicu energije, letjelice se boče bočno.

```js
const game = Captcha3d(stage, field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- `field` je podatak od 5761 bajtova kojeg generira server izazova, sadrži početnu fazu gibanja i prepleteno pohranjenu svjetlinu uzorka. Komponenta nema pristup točnom odgovoru, legendi ni mreži.
- `onBreak(commands, input, x, y)` prima zapise radnji, tip ulaza i poziciju razbijanja. Koordinatni sustav je 1000 × 1200. Istek vremena pokreće `onExpire()`. Aktivira se samo jedan od dva ishoda.
- `setActive(false)` oslobađa tipke i zaustavlja iscrtavanje, vrijeme i dalje teče. Za uklanjanje koristi se `drop()`.
- WebGPU zadužen je za magline, kristalne odraze i vanjsku ljusku letjelica. Pri smanjenju dinamičkih efekata, gubitku uređaja ili kada nema WebGPU-a zadržava se ravninska letjelica, uzorci i iste radnje.
- Tekstove osigurava rječnik komponente. Klizna traka i upute dijele horizontalnu sredinu; pri promjeni jezika tekst, imena za pristupačnost i brojke odbrojavanja ažuriraju se na mjestu.
