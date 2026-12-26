---
publish: false
---

# Binaire interface voor de vliegcaptcha

Voer in de rootmap van WebC `bun run captcha` uit om de lokale Bun-service te starten. De demo deelt een Wasm-bestand met de server.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Het ophalen van een vraag gebeurt via een POST naar `/captcha`. De response bevat achtereenvolgens een 16-byte vraagnummer, een 2-byte SVG-lengte, de SVG en 4333 bytes speeldata. De speeldata bestaat uit een 8-byte bewegingszaad, een 5-byte initiële oriëntatie en 4320 bytes geïnterleaved partikeldata. Elke schijf heeft 288 deeltjes; elk deeltje wordt weergegeven met drie bytes voor driedimensionale positie en helderheid. De server speelt patrouilleren, aanhoudende treffers en sprongen af op basis van de zaad die in de ticket is opgeslagen; de client hoeft geen positie- of teleportatie-evenementen in te dienen.
- De verificatie dient het vraagnummer, 2 bytes operanden, 4 bytes tracé-descriptor, frame-per-frame acties en het tracé in naar `/captcha/verify`. Vast 20 stappen per seconde, maximaal 500 stappen en 63 tracépunten. Een 22-byte header plus acties en tracé; het hele pakket is maximaal 837 bytes. De client zendt een ongecomprimeerd binair requestlichaam; `Content-Length` is vereist. Het meest significante bit van elke actie geeft het vuren aan, de overige 7 bits de schuifbaanspositie.
- Multibyte-integers zijn little-endian; het content-type is `application/octet-stream`. Bij gzip-ondersteuning wordt de response gecomprimeerd. Bij geslaagde verificatie wordt 204 teruggegeven, bij mislukte 422. Beide hebben geen response-lichaam. Pas na het klikken op opnieuw proberen haalt de client een nieuwe vraag op. Elke ticket wordt slechts één keer geverifieerd.
- De Bun-service stelt `maxRequestBodySize` in op 837. Het verificatieroute weert verzoeken zonder lengte af (411), verzoeken die te lang zijn (413) en verzoeken met content-encoding (415). De Wasm controleert vóór het afspelen het aantal stappen, de duur en de totale lengte.
- De server kan via de optionele `onTrace`-callback `{ id, commands, trace, passed }` lezen. De demo slaat het ticket op binnen het proces en koppelt het niet aan een bedrijfsessie.
