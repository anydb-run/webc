# Modulaarinen kirjautumisen ja tilin kehys

`Auth` vastaa kirjautumisesta, rekisteröitymisestä, salasanan nollauksen ponnahdusikkunasta ja upotetun prosessin orkestoinnista. Modulissa ei ole mukana tiettyä kanavaa, kolmannen osapuolen alustaa tai tililistan toteutusta. Tilanhallinta, laajennus ja protokollavakiot sijaitsevat puhtaassa skriptimoduulissa [user](../user/), ja kykyt rekisteröidään tarpeen mukaan metodilla `use(...)`:

- [AuthAccount](../AuthAccount/): monien tilien lista, vaihto, uloskirjautuminen ja poisto
- [AuthMail](../AuthMail/): sähköpostikirjautuminen salasanalla, rekisteröityminen ja salasanan nollaaminen
- [AuthSms](../AuthSms/): mobiilin salasanakirjautuminen, SMS-varmistuskoodikirjautuminen, rekisteröityminen ja salasanan nollaaminen
- [AuthOauth](../AuthOauth/): kolmannen osapuolen tilin valtuutettu kirjautuminen

Jos kyseinen kyky ei ole rekisteröity tai vastaavaa vaihetta ei ole avattu, komponentteja `InputPhone`, `DropBar`, `DropChoice`, `ManageList`, `Pop`, `Scroll`, `Avatar`, `TabLine`, `InputCode` ja `BoxMd` ei ladata. Ladattaessa näytetään yhdenmukaisesti [Load](../Load/).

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
