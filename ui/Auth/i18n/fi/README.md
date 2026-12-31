# Modulaarinen kirjautumisen ja tilin kehys

`Auth` vastaa kirjautumisesta, rekisteröitymisestä, salasanan nollauksen ponnahdusikkunasta ja upotetun prosessin orkestoinnista. Modulissa ei ole mukana tiettyä kanavaa, kolmannen osapuolen alustaa tai tililistan toteutusta. Tilanhallinta, laajennus ja protokollavakiot sijaitsevat puhtaassa skriptimoduulissa [user](../user/), ja kykyt rekisteröidään tarpeen mukaan metodilla `use(...)`:

- [AuthAccount](../AuthAccount/): monien tilien lista, vaihto, uloskirjautuminen ja poisto
- [AuthMail](../AuthMail/): sähköpostikirjautuminen salasanalla, rekisteröityminen ja salasanan nollaaminen
- [AuthSms](../AuthSms/): mobiilin salasanakirjautuminen, SMS-varmistuskoodikirjautuminen, rekisteröityminen ja salasanan nollaaminen
- [AuthOauth](../AuthOauth/): kolmannen osapuolen tilin valtuutettu kirjautuminen

## Lataus ja vaihto

- Avauksen yhteydessä tili ja latausnäyttö ladataan samanaikaisesti. Jos tilitilannekuva on jo olemassa, siirry suoraan vastaavaan vaiheeseen.
- Nykyisen vaiheen välilehtipalkki, alamenukset ja syötekentät ladataan samanaikaisesti, ja niille on yhteinen [Load](../Load/). Kun kirjautumistapaa vaihdetaan, jo ladattu välilehtipalkki on yhä käytettävissä, ja vaiheesta poistumisen jälkeen myöhästyneet tulokset ohitetaan.
- Kun kolmannen osapuolen kirjautuminen on käytössä, valtuutuspainike ja kirjautumislomake ladataan samanaikaisesti. Syöttö voidaan aloittaa heti kun lomake on käytettävissä. Jos valtuutuspainikkeen lataus epäonnistuu, sitä voidaan uudelleenyrittää erikseen. Kun ainoa käytettävissä oleva kirjautumistapa on kolmannen osapuolen kirjautuminen, se näyttää latausilmoituksen.
- Matkapuhelinten aluekoodit, vahvistuskoodit ja käyttösopimusehdot ladataan tarvittaessa. Kun vaihdetaan takaisin jo ladattuun kirjautumistapaan, välimuistia käytetään suoraan.

## Peruskäyttö

```js
import { init, onAuth, use } from './ui/user/_.js'
import { authOpen } from './ui/Auth/_.js'
import authAccount from './ui/AuthAccount/_.js'
import authMail from './ui/AuthMail/_.js'

init(accountLi, switchAccount, signout, signoutAll, forget, settings, agreementUrl)
use(
  authAccount(),
  authMail(loginEmail, sendEmail, resetEmail, signupEmail)
)
const off = onAuth((uid, rows) => {
  console.log(uid, rows)
})
```

- Kun käytössä on vain yksi kirjautumistapa (esim. pelkkä `AuthMail`), yläreunassa ei näytetä `TabLine`-vaihtopalkkia.
- Kun salasanan rekisteröintiin tai nollaamiseen on käytettävissä vain yksi kanava, napsautus vie suoraan asiaankuuluvaan lomakkeeseen ohittaen kanavavalintasivun. Kanavia on kaksi tai enemmän, näytetään dynaaminen valintasivu; jos käytettävissä ei ole yhtäkään kanavaa, pääsylinkki piilotetaan.
- Jos `AuthAccount` ei ole rekisteröity, avauksen jälkeen siirrytään suoraan kirjautumislomakkeelle eikä palautuspainiketta tilitietolistaan näytetä.
- Eristetyssä instanssissa käytetään `authBind()`-funktiota, joka palauttaa `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Esittely ja ominaisuuksien kytkimet

Esittelysivulla on viisi kytkintä: ”Tilien hallinta”, ”Sähköposti”, ”Puhelimen salasana”, ”Tekstiviesti” ja ”Kolmannen osapuolen kirjautuminen”. Niillä kutsutaan reaaliajassa `use(...)`-funktiota rekisteröityjen lisäosien vaihtamiseksi, jotta voidaan tarkistaa navigointipalkin, rekisteröinnin/salasanan nollaamisen kanavavalintasivun sekä tilitietolistan muutokset.
