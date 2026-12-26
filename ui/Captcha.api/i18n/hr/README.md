---
publish: false
---

# Binarni interfejs za CAPTCHA letjelica

U korijenskom direktoriju WebC-a pokrenite `bun run captcha` za pokretanje lokalnog Bun servisa. Demonstracija i poslužitelj dijele isti Wasm.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Za dobivanje zadatka šalje se POST na `/captcha`. Odgovor sadrži redom: 16 bajtova broja zadatka, 2 bajta duljine SVG-a, SVG i 4333 bajta podataka igre. Podaci igre sastoje se od 8 bajtova seed-a kretanja, 5 bajtova početnog smjera i 4320 bajtova isprepletenih podataka čestica. Svaki disk ima 288 čestica; svaka se čestica predstavlja triju bajta za trodimenzionalni položaj i svjetlinu. Server prema seed-u spremljenom u karatici ponovno reproducira krstarenje, kontinuirano pogađanje i preskake; klijent ne mora slati događaje položaja ni teleportacije.
- Provjeru se vrši slanjem broja zadatka, 2-bajtnog operanda, 4-bajtnog deskriptora trage, operacija po okviru i trage na `/captcha/verify`. Fiksno 20 koraka u sekundi, najviše 500 koraka i 63 točke trage. Zaglavlje od 22 bajta plus operacije i traga; cijeli paket najviše 837 bajtova. Klijent šalje nekompresirani binarni tijelo zahtjeva s obaveznim `Content-Length`. Najviši bit svake operacije označava paljbu, preostalih 7 bitova položaj klizača.
- Višebajtne cjelobrojne vrijednosti u little-endian poretku; tip poruke je `application/octet-stream`. Pri podršci za gzip odgovor se komprimira. Pri uspješnoj provjeri vraća se 204, pri neuspješnoj 422; oba nema tijelo odgovora. Tek nakon klika na Pokušaj ponovno klijent ponovno dohvaća zadatak. Svaka se karatica provjerava samo jednom.
- Bun usluga postavlja `maxRequestBodySize` na 837. Ruta provjere odbija zahtjeve bez duljine (411), predugačke zahtjeve (413) i zahtjeve s kodiranjem sadržaja (415). Wasm prije reprodukcije provjerava broj koraka, trajanje i ukupnu duljinu.
- Poslužitelj putem opcijskog poziva `onTrace` čita `{ id, commands, trace, passed }`. Demonstracija kupone pohranjuje unutar procesa, bez povezivanja s poslovnom sesijom.
