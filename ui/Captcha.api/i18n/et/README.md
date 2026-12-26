---
publish: false
---

# Lennukontrollkoodi binaarne liides

Käivitage kohalik Bun-teenus, täites WebC-i juurkataloogis käsu `bun run captcha`. Demo ja server jagavad ühte Wasm-moodulit.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Küsimuse hankimiseks saadetakse `/captcha`-le POST-päring. Vastus sisaldab järjest 16-bäitset küsimuse ID-d, 2-bäitset SVG pikkust, SVG-d ja 4333-bäitset mänguandmet. Mänguandmed koosnevad 8-bäitsest liikumise seemnest, 5-bäitsest algasendist ja 4320-bäitsest vahelduva jada osakeste andmetest. Igal UFO-l on 288 osakest; iga osake kasutab kolme baiti kolmemõõtmelise asukoha ja heleduse esitamiseks. Server taasesitab piletis salvestatud seemne alusel ristlende, pideva tabamise ja hüppeid; kliendil pole vaja esitada asukoha ega teleportatsiooni sündmusi.
- Kontrollimiseks saadetakse `/captcha/verify`-le küsimuse ID, 2-bäitne operand, 4-bäitne trajektoori kirjeldaja, raam kaupa toimingud ja trajektoor. Sagedus on püsiv 20 sammu sekundis, maksimaalselt 500 sammu ja 63 trajektoori punkti. 22-bäitseline pea lisaks toimingutele ja trajektoorile, tervikpaketiga maksimaalselt 837 baiti. Klient saatab kompressimata binaarse päringu keha, millel peab olema `Content-Length`. Iga toimingu kõige kõrgem bit tähistab tulistamist, ülejäänud 7 bitti tähistavad liugri asukohta.
- Mitebäitsed tervarud on little-endian kujul. Sõnumitüüp on `application/octet-stream`. Toetatakse gzip-kompressiooni vastustel. Kontrollimise edukal läbimisel tagastatakse 204, edukal ebaõnnumisel 422. Mõlemal juhul puudub vastuse keha. Klient hõlmab küsimust uuesti alles pärast uuesti proovimise klõpsamist. Iga pilet kontrollitakse ainult üks kord.
- Bun-server seadistab `maxRequestBodySize` väärtuseks 837. Kontrollimise marsruut keeldub pikkuse puudumise korral (411), liiga pika päringu korral (413) ja sisukodeeringuga päringu korral (415). Wasm kontrollib taasesitamise eel sammude arvu, kestust ja kogupikkust.
- Server loeb valikulise `onTrace` tagasiside kaudu `{ id, commands, trace, passed }`. Demo salvestab piletid protsessisiseselt ja pole ühendatud ärisessioonidega.
