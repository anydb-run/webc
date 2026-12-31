# Kolmannen osapuolen valtuutettu kirjautumislisäosa

[Auth](../Auth/)-moduulille suunnattu itsenäinen kolmannen osapuolen tiliin perustuva kirjautumislisäosa, joka syöttää tarpeen mukaan valtuutuskutsut ja alustalistat sekä lataa [DropBar](../DropBar/)-komponentin dynaamisesti kirjautumislomaketta avattaessa.

## Käyttö

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Parametrit välitetään järjestyksessä: `(authorize, provider_li)`.
- Jokaisen kohdan muoto on `[näyttönimi, CSS-luokka, alustan numero-ID]`. ID:n ei saa olla välillä `1`–`8`.
- `provider_li.js` sisältää yhdeksän yleisesti käytettyä alustaa ja niihin liittyvät kuvakestyylit; mukautettuja alustoja käytettäessä tätä tiedostoa ei tarvitse tuoda.
