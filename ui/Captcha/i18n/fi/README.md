# Monivaiheinen binäärisen napsautusvalintakoodi

Pisteklikkaukseen perustuva captcha-komponentti `@i18n.site/icode`-binäärikoodausprotokollan pohjalta, jossa on sisäänrakennettu `POST /captcha`-haku, paikallinen uudelleenpäätys epäonnistuessa, reaaliaikainen monikielinen vaihto ja FIFO-sarjaikkunajono; yhteensopiva `hix`-kehyksen palvelimen captcha-välilaitteen ja `reqCap`-aktivoidun vahvistuksen kanssa.

- Asennus: `Captcha(dom, onSubmit, opt_li?)` palauttaa purkufunktion. `Challenge`-kehys haetaan `POST`-pyynnöstä `CAP_PATH`:sta (oletus `/captcha`); klikkauksen jälkeen koodataan `(Seed, Vec<(u16, u16)>)` ja kutsutaan `onSubmit(frame, signal)`: jos palautetaan `Uint8Array`, haaste uusitaan paikallaan; jos palautetaan `false`, haaste haetaan uudelleen; jos palautetaan `true` tai `undefined`, siirrytään valmiustilaan ja `CAP_DONE` laukaistaan
- Ikkuna: `captchaOpen(onSubmit, opt_li?)` suorittaa captchan lasiikkunassa ja läpäisee `onSubmit`-kutsun; valmiiksi palauttaa `true`, ikkunan sulkeminen tai ulkoisen `CAP_SIGNAL`-keskeytys palauttaa `undefined`
- Integraatio: `captchaSolver(opt_li?)` palauttaa `[handler, abort]` FIFO-sarjaikkunankäsittelijän; `captchaSolve` on oletusinstanssi, joka voi syöttää suoraan `netConf([[NET_ON_CAPTCHA, captchaSolve]])`:iin. Useiden samanaikaisten captcha-pyyntöjen kohdalla ikkunat avautuvat tullaan-palvelutaan-järjestyksessä peräkkäin; jonossa odottava kutsu, jonka `AbortSignal` keskeytetään, poistuu välittömästi keskeyttämättä nykyistä ikkunaa; nykyisen aktiivisen kutsun keskeyttäminen tai ikkunan sulkeminen siirtää seuraavaan odottavaan
- Koodaus/Decoding: `js/codec.js` käyttää uudelleen `@i18n.site/icode`-paketin vientejä `challengeDecode` ja `clickEncode`; koordinaatit siirretään suoraan numeerisena taulukkona

## Valintavakiot (`[[avain, arvo], ...]`)

- `CAP_PATH`: `POST`-polku tai osoite, josta haastekehykset haetaan, oletus `/captcha`
- `CAP_CHALLENGE`: valinnainen esilataus binääriselle haastekehys `Uint8Array`:lle; jäsennysvirheessä palaututaan automaattisesti `CAP_PATH`:hin
- `CAP_DOM`: valinnainen ikkunan asennussolmu
- `CAP_SIGNAL`: valinnainen `AbortSignal`; keskeytyksessä ikkuna suljetaan ja käynnissä olevat pyynnöt perutaan
- `CAP_DONE`: valinnainen valmiuskallback, joka laukaistaan hyväksymistilan esittämisen päätyttyä
- `SOLVER_FN` / `SOLVER_ABORT`: `captchaSolver()`-tupleen indeksi-vakiot
