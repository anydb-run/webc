---
publish: false
---

# Binærgrensesnittet for fly-CAPTCHA

I WebC-rota køyrer du `bun run captcha` for å starte ei lokal Bun-teneste. Demoen og tenesta deler éin Wasm.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Henting av oppgåve sender POST til `/captcha`. Svaret er i rekkjefølgje eit oppgåvenummer på 16 byte, ei SVG-lengd på 2 byte, SVG og 5761 byte speldata.
- Verifisering sender oppgåvenummer, operasjonstal på 2 byte, sporbeskrivar på 4 byte, operasjonar per ramme og spor til `/captcha/verify`. Heile pakken er maksimalt 837 byte. Den høgaste biten i kvar operasjon viser skyting, og dei resterande 7 bitane viser skinneposisjonen.
- Fleirbytes heiltal er i little-endian, og meldingstypen er `application/octet-stream`. Vellykka verifisering returnerer 204, mislykka verifisering returnerer 422. Kvar billett blir berre verifisert éin gong.
- Tenarsida les `{ id, commands, trace, passed }` gjennom den valfrie callbacken `onTrace`. Demoen lagrar billettar i prosessen og er ikkje integrert med forretningsøkta.
