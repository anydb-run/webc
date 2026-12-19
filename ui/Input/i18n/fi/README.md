# Liukuva etiketti – nestemäisen lasin syöttökenttä

Puhtaalla CSS:llä toteutettu liukuva etikettisyöttökenttä: kun kenttä on tyhjä, etiketti on keskellä ja toimii sijaintipaikkamerkintänä; kun kenttä saa fokusin tai siihen kirjoitetaan sisältöä, etiketti pienenee ja siirtyy sulavasti ylös yläosassa olevaksi yläetiketiksi. Lisäksi tuotetaan kevyt liitäntäfunktio, jolla etiketit ja vihjeet voidaan päivittää paikallaan kielenvaihdon yhteydessä menettämättä syötettyä sisältöä eikä kohdistusta.

## Yhdistämisen avainkohdat

Kiinnittäminen edellyttää vain konteineria. Oletuksena luodaan tyhjä tekstikenttä. `init(label, hint?)` asettaa kerrallaan kelluvan merkin ja fokusvinkin. Syötetiedot, pakollisuus ja käytöstä poistettu tila ohjataan suoraan alkuperäisen syöttökentän kautta. Ennen lomakkeen poistamista kutsutaan `unmount()`.

Salasanoihin voi käyttää [InputPassword](https://webc.site/zh/ui/InputPassword)-komponenttia ja vahvistuskodeihin [InputCode](https://webc.site/zh/ui/InputCode)-komponenttia. Salasanakenttä ja olemassa olevaan tiliin sidottu vahvistuskoodikenttä palauttavat molemmat `[input, init, unmount]`.

## Käyttöesimerkki

```js
const [in_email, initEmail, un_email] = Input(form, '', 'email'),
  [in_pass, initPass, un_pass] = InputPassword(form),
  [in_url, initUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    initEmail(email)
    initPass(pass, pass_hint(8))
    initUrl(verify_url)
  })
```

Myös staattisessa HTML-sivussa voi kirjoittaa suoraan seuraavan rakenteen ja hyödyntää puhtaita CSS-tyylejä:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Rajapinnat ja parametrit

- `Input(dom, val = '', type = 'text', cls = '')`: kiinnittää elementtiin `dom` merkinnän `<label class="Input">` ja palauttaa `[ipt, init, unmount]`
- `ipt`: natiivi `<input>`-elementti, jonka `.value`-arvoa voi lukea ja kirjoittaa suoraan tai asettaa `.disabled = true`
- `init(label, hint?)` päivittää tekstin paikan päällä säilyttäen syötetyn sisällön ja fokusoinnin. Jos vinkki jätetään pois, vanha vinkki poistetaan. CSS:n tilanvaihtoon tarvittava tyhjä tila säilytetään.
- `unmount()`: irrottaa solmun ja siivoaa resurssit

## Tyyliklassit ja tilat

- `.Input`: oletusarvoinen, `52px` korkuinen nestemäisen lasin liukuvaan etikettiin perustuva syöttökenttä, joka tukee RTL-logiikkaan perustuvaa sijoittelua sekä hover-tilan kohdistusvalonkehää
- `.Input.Sm`: kompakti `42px` korkuinen versio, jossa `10px` pyöristetyt kulmat, soveltuu työkalupalkkeihin ja lomakkeiden yhdistettyihin rivimi
- `.Input.Mono`: syötettynä sisältönä käytetään monospaattia `--font-mono`, etiketti säilyttää tavanomaisen sans-serifin
- `.Input.Err`: virhetarkistustila, jossa reunus, kohdistusvalonkehä, kohdistin ja liukuva etiketti vaihtuvat yhtenäisesti varoituspunaiseksi
- `input:disabled`: näyttää automaattisesti poistetun tilan läpikuultavalla harmaalla pohjalla ja poistettuna kohdistimena

## Yhdistetyt syöttökentät

- `.InputStack` järjestää lomakkeen ohjauselementit pystysuunnassa siten, että virheilmoitus tulee suoraan vastaavan syöttökentän perään. Väliä voidaan säätää asetuksella `--input-gap`.
- `.InputRow` sijoittaa syöttökentän samalle riville aluekoodin valitsimen, vahvistuskoodipainikkeen ja muiden ohjauselementtien kanssa. Syöttökenttä vie jäljelle jäävän leveyden.
- `inputAction` tuodaan oletusviennä tiedostosta `Input/action.js`, ja sitä käytetään yhdessä [Btn](https://webc.site/zh/ui/Btn)-komponentin kanssa. `inputAction(dom, icon, value?, type?, cls?)` palauttaa `{ input, init, row, button, unmount }`. Syötä painikkeelle kuvakkeen luokkanimi ja määritä sen jälkeen saavutettavuusnimi sekä napsautuskäyttäytyminen. Salasanan näkyvyyden vaihtaja ja päivämäärän valitsin käyttävät samaa rakennetta.
- Kun yhdistettyyn riviin lisätään `.InputGroup`, virheilmoitus sijoitetaan koko rivin alapuolelle. Aluekoodin valitsin, vahvistuskoodipainike ja salasanan näkyvyyden vaihtaja jäävät alkuperäisille paikoilleen.

## Virheilmoitukset

Syötön aikana vanha ilmoitus piilotetaan. Jo syötetty sisältö tarkistetaan muodon osalta, kun kenttä menettää fokusoinnin. Tyhjä pakollinen kenttä ilmoitetaan lähetettäessä tai `reportValidity()`-metodia kutsuttaessa. Kun useat kentät ovat virheellisiä samanaikaisesti, fokus palautetaan ensimmäiseen virheelliseen kenttään. Ilmoitus linkitetään syöttökenttään `aria-errormessage`-ominaisuudella, ja olemassa oleva `aria-describedby` säilytetään.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Käyttäjänimessä ei saa olla @-merkkiä' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Käyttäjänimi')
inputRequired(name)
```

- `inputRequired(input)` määrittää kentän pakolliseksi. Jos tavallisessa tekstikentässä ei ole määritettyä omaa muotoa, pelkkä tyhjä syöte estetään myös. Salasanoissa käyttäjän syöttämät välilyönnit säilytetään.
- `inputValidity(input, message, show?)` päivittää välittömästi alkuperäisen validoinnin ja palauttaa parhaillaan näkyvän ilmoituksen. Syötön aikana arvo `false` viivästyttää ilmoituksen näyttämistä, kun taas välittömästi ilmoitettavaa tilannetta, kuten virheellisen tiedoston valintaa, varten käytetään arvoa `true`. Kieltä vaihdettaessa kolmas parametri jätetään pois, jotta näkyvä tila säilyy. Tyhjä merkkijono poistaa mukautetun virheen. Alkuperäinen pakollisuustarkistus ja muototarkistus pysyvät edelleen voimassa.
- `Input` linkittää ilmoituksen automaattisesti. Riippumattomille alkuperäisille ohjauselementeille voidaan kiinnittämisen jälkeen kutsua `const unbind = inputFeedback(input)`, esimerkiksi profiilikuvan tiedostonvalitsimessa. Ennen poistamista kutsutaan `unbind()`.
- Useiden kenttien yhteisesti määrittämä tulos voidaan luoda komponentilla `errorBox('EditError')`, jolloin muodostetaan lomakkeen tason ilmoituspiste. Lomake kirjoittaa siihen tekstin epäonnistumisen yhteydessä ja tyhjentää sen uudelleen syöttämisen tai uusintayrityksen yhteydessä. Verkkovirheet ja tallennusvirheet eivät vaikuta kenttien alkuperäiseen validiteettiin.
