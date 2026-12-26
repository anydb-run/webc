---
publish: false
---

# Hegaldiko egiaztapen-kodearen interfaze binarioa

Exekutu `bun run captcha` WebC-ren direktorio errutinean tokiko Bun zerbitzua abiarazteko. Demok Wasm bera partekatzen du zerbitzariarekin.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Galdera jateko `/captcha`-ri POST bidaltzen zaio. Erantzunak, hurrenez hurren: 16 bytes-eko galdera-zenbakia, 2 bytes-eko SVG luzeera, SVG-a eta 4333 bytes-eko joko-datuak. Joko-datuak 8 bytes-eko mugimendu-hazi batek, 5 bytes-eko hasierako norabideak eta 4320 bytes-eko partikula-interkalatutako datuek osatzen dituzte. Dron bakoitzak 288 partikula ditu, eta partikula bakoitzak hiru bytek adierazten du posizio hiru dimentsiokoak eta distira. Zerbitzariak txartelean gordetako hazitik berrantolatzen ditu nabigazioa, jarraian-ekarpenak eta saltzak; bezeroak ez du posizio edo garraio-gertaerarik bidali behar.
- Balioztatzeko galdera-zenbakia, 2 bytes-eko eragiketa-balioa, 4 bytes-eko ibilbide-desribatzailea, frame-ka eragileak eta ibilbidea `/captcha/verify`-ra bidaltzen dira. 20 pauso finko segundoko, gehienez 500 pauso eta 63 ibilbide-puntu. 22 bytes-eko goiburua eragileek eta ibilbidearekin batuz, paketa osoa gehienez 837 bytes. Bezeroak zipatu gabeko eskaera-duru binarioa bidaltzen du; `Content-Length`-a beharrezkoa da. Eragile bakoitzeko bit goienak tiroa adierazten du, eta geroko 7 bitek lerrunaren posizioa.
- Byte anitzeko zenbakiak little-endian ordenan daude, eta mezu-mota `application/octet-stream` da. gzip onartzen bada, erantzunak konprimituta etortzen dira. Balioztatzea pasatzen bada, 204 itzultzen da; ez badu, 422. Biek erantzun-durarik ez dute. Berriz saiatu egiten duenean bezeroak berriro galderak jasotzen ditu. Txartel bakoitza behin soilik balioztatzen da.
- Bun zerbitzuan `maxRequestBodySize` 837 gisa ezartzen da. Balioztatzeko bideak luzerarik gabeko eskaerak (411), gehiegizko luzerako eskaerak (413) eta eduki-kodeketa duen eskaerak (415) ukatzen ditu. Wasm-ek pausoak, denbora eta luzera totala egiaztatzen ditu berrantolatu aurretik.
- Zerbitzariak `onTrace` itzulerakaukadar bidez, aukerako gisa, irakur dezake `{ id, commands, trace, passed }`. Demok txartelak prozesu barruan gordetzen ditu, eta ez dago negozio-sesio batera konektatuta.
