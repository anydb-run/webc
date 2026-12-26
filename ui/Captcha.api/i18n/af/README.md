---
publish: false
---

# Binêre koppelvlak vir die vliegverifikasiekode

Voer `bun run captcha` in die WebC-grondkatalogus uit om die plaaslike Bun-diens te begin. Die demonstrasie en die bediener deel dieselfde Wasm.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Haal 'n vraag op deur 'n POST na `/captcha` te stuur. Die respons bestaan in volgorde uit 'n 16-byt vraagnommer, 'n 2-byt SVG-lengte, die SVG en 4333 byte speeldata. Die speeldata bestaan uit 'n 8-byt bewegingsaad, 'n 5-byt beginoriëntasie en 4320 byte verskoeiende deeltjedata. Elke vliegende skotel het 288 deeltjies, en elke deeltjie word met drie byte as driedimensionele posisie en helderheid verteenwoordig. Die bediener herhaal kruis, aanhoudende trefte en warps op grond van die saad wat in die ticket gestoor is. Die kliënt hoef nie posisie- of teleporteringsgebeurtenisse voor te lê nie.
- Die verifikasie stel die vraagnommer, 'n 2-byt operant, 'n 4-byt trajekbeskrywer, per-raamoperasies en trajek by `/captcha/verify` in. Vaste 20 stappe per sekonde, maksimaal 500 stappe en 63 trajekpunte. 'n 22-byt koptekst saam met operasies en trajek, totale pakket maksimaal 837 byte. Die kliënt stuur 'n ongekompresseerde binêre versoeelikgaam en moet oor `Content-Length` beskik. Die hoogste bit van elke operasie dui op vuur, die oorblywende 7 bitte dui op glybaanposisie.
- Multibyte-integere is klein-eindig. Die boodskapstip is `application/octet-stream`. Gekomprimeer die respons wanneer gzip ondersteun word. By suksesvolle verifikasie word 204 teruggegee; by onsukses word 422 teruggegee. Beid het geen responslikgaam nie. Nádat op 'n hervatting geklik is, haal die kliënt slegs dan weer 'n vraag op. Elke ticket word slegs een keer geverifieer.
- Die Bun-bediening stel `maxRequestBodySize` op 837. Die verifikasieroot afkeur versoe sonder lengte (411), te lang versoe (413) en versoe met inhoudkodering (415). Wasm kontroleer die stappe, gebruikte tyd en totale lengte voordat herhaling plaasvind.
- Die bediener lees `{ id, commands, trace, passed }` via die opsionele `onTrace`-terugroep. Die demonstrasie stoor die tikette binne-in die proses, sonder om hulle aan 'n besigheidsessie te koppel.
