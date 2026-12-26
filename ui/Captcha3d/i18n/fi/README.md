---
publish: false
---

# Kristallilautanen ja kaariradan hävittäjä

Indie-peliesittelyssä näkyy viisi lentävää lautasta. Vedä hävittäjällä tähdäten ja pidä pohjassa ampumiseksi. Jokainen osuma vähentää yhden energiapalkin, ja lautanen väistää sivusuunnassa.

```js
const game = Captcha3d(stage, field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- `field` on tehtävänantajan luoma 5761 tavun data, joka sisältää liikkeiden alkuvaiheen ja vuorotellen tallennetut kuvioiden kirkkaudet. Komponentti ei koske oikeaa vastausta, havainneselitteitä eikä verkkoa.
- `onBreak(commands, input, x, y)` vastaanottaa toimintotietueen, syötetyypin ja läpäisykohdan. Koordinaatisto on 1000 × 1200. Aikarajan ylittyessä käynnistyy `onExpire()`. Molemmista tuloksista vain toinen käynnistyy.
- `setActive(false)` vapauttaa painikkeet ja lopettaa piirtämisen; aika jatkuu. Poistamiseen käytetään `drop()`.
- WebGPU hoitaa tähtisumun, kiteiden heijastukset ja lautanenkuoren. Dynaamisten tehosteiden vähennyksessä, laitteen menetyksessä tai ilman WebGPU:ta käytetään edelleen tasomaista lautasta, kuvioita ja samoja toimintoja.
- Tekstisisältö tulee komponentin sanastosta. Liukusäädin ja selitys jakavat vaakasuunnan keskikohdan; kielen vaihdettaessa teksti, saavutettavuusnimi ja ajastimen numerot päivittyvät paikallaan.
