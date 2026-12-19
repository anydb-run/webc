# Puhelinnumerokenttä, josta voidaan hakea maa- tai alueen suuntanumero

Käytä [SelectSearch](https://webc.site/zh/ui/SelectSearch) -komponenttia suodattamaan suuntanumeron, nykyisen kielen alueen nimen, englanninkielisen nimen tai kahden kirjaimen maakoodin perusteella. Valitse nuolinäppäimillä, vahvista Enterillä ja peruuta Escillä. Voit myös liittää puhelinnumerokenttään täydellisen numeron plusmerkillä.

```js
const phone = InputPhone(form)
phone.init('Puhelinnumero')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Puhelinnumero', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- `InputPhone(dom, value = '', selected = '')` -funktion kolmas parametri määrittää alueen ja suuntanumeron. Alkuarvona voidaan käyttää paikallista numeroa tai +-merkillä alkavaa täydellistä numeroa. Täydellinen numero jaetaan pisimmän suuntanumeron mukaan.
- `init(label, hint?)` päivittää puhelinnumeron merkinnän ja vihjeen nykyiselle sijainnille. Käyttöliittymän kieltä vaihdettaessa alueen nimi päivitetään selaimen `Intl.DisplayNames`-ominaisuuden perusteella.
- `input` on paikallisen numeron syöttökenttä. Suuntanumeron vaihtaminen käynnistää myös tämän syöttökentän `input`-tapahtuman.
- `number()` palauttaa plusmerkillä ja suuntanumerolla varustetun numeromerkkijonon, jossa välilyönnit, sulkeet ja yhdysmerkit on poistettu mutta etunollat säilytetty. Jos suuntanumero on virheellinen, paikallinen numero on tyhjä, sisältää epänumeromerkkejä tai kokonaispituus ylittää 15 numeroa, palautetaan tyhjä merkkijono. Eri maiden numerosäännöt tarkistaa palveluntarjoaja.
- `selection()` palauttaa maakoodista ja suuntanumerosta koostuvan valintatunnisteen, esimerkiksi `CA+1`. Kun komponentti liitetään uudelleen, tämän arvon välittäminen auttaa erottamaan alueita, joilla on yhteinen suuntanumero.
- `preference()` palauttaa valitun alueen tunnisteen. Jos arvo päätellään automaattisesti, palautetaan tyhjä merkkijono. Kun komponentti liitetään uudelleen, tämän arvon välittäminen säilyttää automaattisen sovituksen toiminnan.
- `unmount()` sulkee pudotusvalikon, purkaa tallennustietojen sitomisen sekä poistaa solmun, kuuntelijat ja kieliseurannan.

## Oletussuuntanumero ja paikallinen muisti

Jos alkuperäistä numeroa ja aluetta ei ole määritetty, luetaan ensin samanniminen tallennus. Jos tallennusta ei ole, käytetään [$i18n](https://webc.site/zh/ui/$i18n):n nykyistä kieltä `LANG` ja päätellään yleisesti käytetty alue [country](https://webc.site/zh/ui/country) -ominaisuuden avulla. Esimerkiksi `zh` valitsee +86, `zh-TW` valitsee +886 ja `ja` valitsee +81. Jos aluetta ei löydy tekstiviestiluettelosta, käytetään +86:ta. Vain muokkaamaton tyhjä syöttökenttä noudattaa kielen vaihtuessa oletussuuntanumeroa.

Paikallista tallennusta ei lukea eikä kirjoiteta oletusarvoisesti. Kun `setName('checkout')` kutsutaan, syöttökentän `name`-ominaisuudeksi tulee `checkout`, ja [storeBind](https://webc.site/zh/ui/storeBind) tallentaa viimeksi syötetyn alueen, suuntanumeron ja paikallisen numeron tunnisteeseen `webc:phone:checkout`. Samannimiset instanssit synkronoidaan samalla sivulla ja samalta verkkotunnukselta avatuissa välilehdissä. Laskutusosoitteen ja yhteystietojen kaltaisille erillisille kentille tulee käyttää eri nimiä.

Numeron tyhjentäminen säilyttää suuntanumeron. Kun `setName('')` kutsutaan, synkronointi pysähtyy ja nykyinen arvo sekä aiemmat tallennukset säilyvät. Numerot tallennetaan selaimessa selkokielisinä, joten ominaisuutta tulee käyttää harkiten yhteiskäytössä olevilla laitteilla.

## Suuntanumeroiden lähde

Suuntanumerot on koottu [Alibabain kansainvälisten puhelinnumeroiden koodien](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) perusteella, ja niihin on lisätty [Hollannin Karibian suuntanumero +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) [tekstiviestien kohdealueiden luettelon](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland) mukaisesti. Luettelo tallennetaan paikallisesti, mutta todellinen lähetettävissä olevien viestien kattavuus määräytyy tekstiviestipalvelun käytettävyyden mukaan.
