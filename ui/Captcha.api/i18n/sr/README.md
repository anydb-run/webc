---
publish: false
---

# Бинарни интерфејс CAPTCHA летења

У коренском директоријуму WebC поконите `bun run captcha` да бисте покренули локалну Bun услугу. Демонстрација и сервер деле исти Wasm.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Preuzimanje zadatka slanje je POST zahtevom ka `/captcha`. Odgovor redom sadrži: identifikator zadatka od 16 bajtova, dužinu SVG od 2 bajta, SVG i 4333 bajta igračkih podataka. Igrački podaci se sastoje od 8 bajtova seme kretanja, 5 bajtova početne orijentacije i 4320 bajtova prepletenih podataka o česticama. Svaka letelica ima 288 čestica; svaka čestica se opisuje sa tri bajta za trodimenzionalni položaj i svetlinu. Server na osnovu seme sačuvanog u tiketi ponovo izvršava krstarenje, kontinuirane pogodke i prelazak; klijent ne šalje događaje pozicije ni teleportacije.
- Provera slanje ka `/captcha/verify` identifikator zadatka, broj operacija od 2 bajta, deskriptor traektorije od 4 bajta, operacije po okviru i traektoriju. Fiksno 20 koraka u sekundi, najviše 500 koraka i 63 tačke traektorije. Zaglavlje od 22 bajta uz operacije i traektoriju, ceo paket najviše 837 bajtova. Klijent šalje nekompresovano binarno telo zahteva; obavezan je `Content-Length`. Najviši bit svake operacije označava paljbu, preostalih 7 bitova označava položaj klizača.
- Višebajtni celi brojevi su little-endian, tip poruke je `application/octet-stream`. Odgovor se kompresuje ukoliko se podržava gzip. Uspešna provera vraća 204, neuspešna 422; oba nemaju telo odgovora. Klijent zadatka ponovo preuzima tek po kliku na ponovno. Svaka tika se proverava samo jednom.
- Bun servis postavlja `maxRequestBodySize` na 837. Ruta provere odbija zahteve bez dužine (411), predimenzionirane zahteve (413) i zahteve sa kodiranjem sadržaja (415). Wasm pre ponovnog izvršavanja proveri broj koraka, trajanje i ukupnu dužinu.
- Сервер преко опционег колбека `onTrace` чита `{ id, commands, trace, passed }`. Демонстрација чува билете унутар процеса, без повезивања са пословном сесијом.
