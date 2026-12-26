---
publish: false
---

# Binarni vmesnik za letalski CAPTCHA

V korenski imenik WebC izvedite `bun run captcha`, da zaženete lokalni Bun strežnik. Demo in strežnik delita isto Wasm datoteko.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Za pridobitev naloge pošljite POST na `/captcha`. Odgovor vsebuje zaporedoma 16-bajtno številko naloge, 2-bajtno dolžino SVG-ja, SVG in 5761 bajtov podatkov o igri.
- Za preverjanje pošljite na `/captcha/verify` številko naloge, 2-bajtni operand, 4-bajtni deskriptor sledi, po sličicah navedene operacije in sled. Celoten paket sme imeti največ 837 bajtov. Najvišji bit vsake operacije označuje streljanje, preostalih 7 bitov pa položaj drsnika.
- Večbajtne celoštevilske vrednosti so v little-endian zaporedju, vrsta sporočila pa `application/octet-stream`. Uspešno preverjanje vrne 204, neuspešno pa 422. Vsak kupon se preveri le enkrat.
- Strežnik prek opcionalnega povratnega klica `onTrace` bere `{ id, commands, trace, passed }`. Demo kupone hrani v procesu, brez povezave s poslovnimi sejami.
