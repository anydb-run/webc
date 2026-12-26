---
publish: false
---

# Binärt gränssnitt för flygcaptcha

Kör `bun run captcha` i WebC:s rotkatalog för att starta den lokala Bun-tjänsten. Demot och servern delar samma Wasm.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Frågehämtning skickar POST till `/captcha`. Responsen innehåller i ordning 16 bytes frågnummer, 2 bytes SVG-längd, SVG:n och 4333 bytes speldata. Speldatan består av 8 bytes rörelseed, 5 bytes initialriktning och 4320 bytes flätad partikeldata. Varje fluggräde har 288 partiklar, och varje partikel beskrivs med tre bytes för tre-dimensionell position och ljusstyrka. Servern återspelar kryssning, fortlöpande träffar och hopp utifrån seeden som sparats i biljetten; klienten behöver inte skicka positions- eller teleporterevenier.
- Verifikation skickar frågnummer, 2 bytes operand, 4 bytes banbeskrivare, per-ram-operationer och bana till `/captcha/verify`. Fast 20 steg per sekund, max 500 steg och 63 banpunkter. 22 bytes header plus operationer och bana, totalt max 837 bytes. Klienten skickar okomprimerad binär anropskropp med obligatorisk `Content-Length`. Varje operations msta bit anger eldning; de övriga 7 bitarna anger glidspårsposition.
- Mångbyste-integer är little-endian, meddelandestypen är `application/octet-stream`. Responsen komprimeras om gzip stöds. Vid lyckad verifiering returneras 204, vid misslyckad 422. Ingetdera har responskropp. Klienten hämtar ny fråga först efter klick på Försök igen. Varje biljett verifieras endast en gång.
- Bun-tjänsten sätter `maxRequestBodySize` till 837. Verifikationsrutinen avvisar fördringar utan längd (411), för långa fördringar (413) och fördringar med innehållskodning (415). Wasm:en kontrollerar stegantal, tidsåtgång och total längd före återuppspelning.
- Servern läser via den valfria `onTrace`-kallbacken `{ id, commands, trace, passed }`. Demot lagrar verifikat i processen, inte anslutet till någon affärssession.
