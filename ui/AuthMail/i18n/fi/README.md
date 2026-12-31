# Sähköpostikirjautumis- ja rekisteröintilaajennus

[Auth](../Auth/)-järjestelmälle suunnattu itsenäinen sähköpostikanavalajennus, joka tuottaa tarpeen mukaan sähköpostilla kirjautumisen, vahvistuskoodien lähetyksen, salasanan palauttamisen ja rekisteröintikutsut.

## Käyttö

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Parametrit välitetään järjestyksessä: `(login, send?, reset?, signup?)`.
- Jos `send` tai `signup` jätetään pois, rekisteröintipainike piilotetaan; jos `login`, `send` tai `reset` jätetään pois, salasanan palauttamisen painike piilotetaan.
- Sähköpostin syöttökenttäkomponentti [Input](../Input/) ladataan tarpeen mukaan dynaamisella `import`-käytöllä vasta sähköpostilomakkeen avautuessa.
- Kutsumalla `off()`-metodia laajennuksen voi milloin tahansa poistaa käytöstä, jolloin Auth-käyttöliittymän valikkopalkki sekä rekisteröinti- ja salasanan palauttamislinkit päivittyvät välittömästi.
