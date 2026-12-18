# Kui RPC nõuab sisselogimist, avage automaatselt sisselogimisaken

Käivitage `webc add Auth.hix`, et installida [Auth](https://webc.site/zh/ui/Auth) ja RPC-adapter. Kui kogu saidil on juba kutsutud [api init(url)](https://webc.site/zh/ui/api), piisab kontojuhtimise alustamisest ja sisselogimisviisi valimisest; hüpikakna korduv sidumine pole vajalik.

## Eraldi ühendamine

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Konto liidese tagastatav väärtus

Adapter kasutab otse [Authi konto liidest](https://webc.site/zh/ui/Auth). Ühenduse loomisel genereeritava RPC puhul on järgmised iga funktsiooni edukale täitmisele järgnevad tulemused.

- `accountLi()` tagastab massiivi `[uid, name, state, method, account?, avatar?]`; tühja loendi korral tagastatakse `[]`. Kolmanda osapoole konto `method` on platvormi ID, platvormi nime tõlgib esivara. Valikuline `avatar` on avatari aadress.
- `loginEmail(email, password)` ja `switchAccount(uid)` tagastavad `[uid, name]`. Sama vormingut kasutavad ka telefoni parooli, SMS-i ja kolmanda osapoole sisselogimine.
- `signout(uid)`, `signoutAll()` ja `forget(uid)` tagastavad `ACCEPTED` (1). Toimingu keeldumisel tagastatakse `REJECTED` (0), sisselogimisel registreerimata konto puhul `NOT_REGISTERED` (-1). Taotluse erand visatakse otse välja.

## Sisselogimise hüpikaken ja algne taotlus

- `authHix()` seob `authDialog` RPC-ga. Kohandatud hüpikakna korral kutsuge `init(dialog)`; mõlemal viisil tagastatakse tühistamisfunktsioon.
- `dialog()` tagastab `[result, close]`. Eduka sisselogimise korral annab `await result` tulemuseks `[uid, name]`; sulgemise korral `false`. `close()` sulgeb ainult kasutajaliidese; juba esitatud sisselogimistoiming jätkub.
- Kui saadetakse `NeedSignin`, kasutavad paralleelsed taotlused üht hüpikakent. Iga taotlus ebaõnnestub endiselt oma algse olekuga; pärast edukat sisselogimist otsustab ärilogika, kas taotlus uuesti proovida. Kontojuhtimise alustamata olekul hüpikakent ei kuvata.
- Saidi vahetamisel kutsuge `offDialog()`, et sulgeda hüpikaken ja tühistada sidumine, seejärel kutsuge `offEmail()`, `offAccounts()` ja `offRpc()`, vabastades ülejäänud seadistused.
