# Jos RPC:llä on kirjautumistarve, kirjautumisikkuna avautuu automaattisesti

Suorita `webc add Auth.hix` asentaaksesi [Auth](https://webc.site/zh/ui/Auth) -moduulin ja RPC-sovitinmoduulin. Kun koko sivustolla on jo kutsuttu [api:n init(url)](https://webc.site/zh/ui/api), riittää alustaa tilihallinta ja valita kirjautumistapa; ponnahdusikkunan uudelleen sitoa ei tarvitse.

## Erillinen liitäntä

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Tili-rajapinnan palautusarvo

Sovitinmoduuli käyttää suoraan [Auth-moduulin tili-rajapintaa](https://webc.site/zh/ui/Auth). Kun liitäntä luo RPC:n, alla on kunkin funktion onnistuessa palautettava tulos.

- `accountLi()` palauttaa taulukon `[uid, name, state, method, account?, avatar?]`. Tyhjä luettelo palauttaa `[]`. Kolmannen osapuolen tileillä `method` on alustan tunniste, ja alustan nimi käännetään frontend-kerroksessa. Valinnainen `avatar` on käyttäjäkuvan osoite.
- `loginEmail(email, password)` ja `switchAccount(uid)` palauttavat `[uid, name]`. Myös puhelinnumerolla ja salasanalla, tekstiviestillä sekä kolmannen osapuolen palveluilla kirjautuminen käyttävät tätä muotoa.
- `signout(uid)`, `signoutAll()` ja `forget(uid)` palauttavat `ACCEPTED` (1). Toiminnon hylätessä palautetaan `REJECTED` (0), ja jos tiliä ei ole rekisteröity kirjautumisen yhteydessä, palautetaan `NOT_REGISTERED` (-1). Pyynnön poikkeustilanteessa poikkeus heitetään suoraan.

## Kirjautumisponnahdusikkuna ja alkuperäinen pyyntö

- `authHix()` sitoo `authDialog` RPC:hen. Kun ponnahdusikkuna määritellään itse, kutsutaan `init(dialog)`; molemmat tavat palauttavat irtautumisfunktion.
- `dialog()` palauttaa `[result, close]`. Kun kirjautuminen onnistuu, `await result` tuottaa `[uid, name]`; ikkunan sulkeutuminen tuottaa `false`. `close()` sulkee vain käyttöliittymän, ja jo lähetetty kirjautuminen jatkuu.
- Kun vastaanotetaan `NeedSignin`, samanaikaiset pyynnöt käyttävät yhtä ponnahdusikkunaa. Jokainen pyyntö epäonnistuu edelleen alkuperäisessä tilassaan, ja kirjautumisen onnistuttua liiketoiminta päättää, yritetäänkö pyyntö uudelleen. Jos tilihallintaa ei ole alustettu, ponnahdusikkunaa ei näytetä.
- Kun sivustoa vaihdetaan, kutsutaan `offDialog()` sulkeaksesi ponnahdusikkunan ja purkaaksesi sitoumukset. Sen jälkeen kutsutaan `offEmail()`, `offAccounts()` ja `offRpc()` vapauttaaksesi muut asetukset.
