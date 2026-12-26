---
publish: false
---

# Det binære API til fly-captcha

Kør `bun run captcha` i WebC's rodmappe for at starte en lokal Bun-service. Demoen og serveren deler én fælles Wasm-binær.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Hentning af udfordring udsendes som POST til `/captcha`. Responsen indeholder i rækkefølge 16 bytes med udfordrings-ID, 2 bytes med SVG-længde, SVG'en og 4333 bytes spildata. Spildataen består af 8 bytes bevægelsesseed, 5 bytes initial retning og 4320 bytes interlaced partikeldata. Hvert rumskib har 288 partikler, hvor hver partikel repræsenteres ved tre bytes for tredimensionel position og lysstyrke. Serveren replayerer cruise, vedvarende treffere og teleport baseret på den seed, der er gemt i billetten, og klienten behøver ikke at indsende positions- eller teleportbegivenheder.
- Verificering indsendes til `/captcha/verify` med udfordrings-ID, 2 bytes operand, 4 bytes banedeskriptor, input pr. ramme og bane. Fast 20 steps pr. sekund, højst 500 steps og 63 banepunkter. 22 bytes header plus input og bane, hele pakken højst 837 bytes. Klienten sender en ukomprimeret binær request-body og skal angive `Content-Length`. MSB i hver input angiver skydning, de øvrige 7 bits angiver gliderposition.
- Flere-bytes heltal er little-endian, medietype er `application/octet-stream`. Responsen komprimeres, hvis gzip understøttes. Vellykket verificering returnerer 204, mislykket returnerer 422. Ingen af dem har respo-body. Klienten henter en ny udfordring først, efter at have klikket på Gentag. Hver billett verificeres kun én gang.
- Bun-tjenesten sætter `maxRequestBodySize` til 837. Verificeringsrouten afviser anmodninger uden længde (411), for lange anmodninger (413) og anmodninger med indholdskodning (415). Wasm tjekker antallet af steps, varighed og samlet længde før replay.
- Serveren læser `{ id, commands, trace, passed }` via den valgfri `onTrace`-callback. Demoen opbevarer billetter i processen uden tilknytning til forretningsflow.
