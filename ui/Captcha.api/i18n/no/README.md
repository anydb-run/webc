---
publish: false
---

# Det binære grensesnittet for flyverifiseringskoden

Kjør `bun run captcha` i WebCs rotmappe for å starte den lokale Bun-tjenesten. Demonstrasjonen og serveren deler én Wasm-fil.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- For å hente en utfordring, send en POST-forespørsel til `/captcha`. Responsen inneholder etter hverandre 16 bytes med utfordrings-ID, 2 bytes med SVG-lengde, SVG og 4333 bytes med spiledata. Spiledataen består av 8 bytes med bevegelsesfrø, 5 bytes med startretning og 4320 bytes med interlaced partikkeldata. Hver flygende tallerken har 288 partikler, og hver partikkel bruker tre bytes for å representere tre-dimensjonal posisjon og lysstyrke. Serveren gjenskaper kryssing, vedvarende treff og teleportering basert på frøet som er lagret i billetten, og klienten trenger ikke å sende posisjon eller teleport-hendelser.
- Verifisering sender utfordrings-ID, 2 bytes med operasjonstall, 4 bytes med baneskrivehode, frame-vise operasjoner og bane til `/captcha/verify`. Fast 20 steg per sekund, maks 500 steg og 63 banepunkter. 22 bytes med header pluss operasjoner og bane, totalt maks 837 bytes. Klienten sender ukomprimert binær forespørselslegeme, med pålagt `Content-Length`. Høyeste bit i hver operasjon angir ildspredning, de øvrige 7 bitene angir glidespåkens posisjon.
- Multibyte-integer er little-endian, og meldingstypen er `application/octet-stream`. Responsen komprimeres med gzip når det støttes. Ved godkjent verifisering returneres 204, ved avvist verifisering returneres 422. Ingen av dem har responslegeme. Klienten henter en ny utfordring først etter at brukeren har klikket på «Prøv igjen». Hver billett verifiseres kun én gang.
- Bun-tjenesten setter `maxRequestBodySize` til 837. Verifiseringsrutinen avviser forespørsler uten lengde (411), for lange forespørsler (413) og forespørsler med innehaldskoding (415). Wasm sjekker antall steg, varighet og total lengde før gjenspill.
- Serveren leser `{ id, commands, trace, passed }` gjennom den valgfrie `onTrace`-tilbakekallingen. Demonstrasjonen lagrer billetten i prosessen og knytter den ikke til noen forretningsøkt.
