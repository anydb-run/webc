# Pluggabiljna prijava i okvir računa

Modul `Auth` odgovoran je za prijavu, registraciju, dijaloške prozore za reset lozinke i orkestraciju ugrađenih tokova, a sam po sebi ne sadrži implementaciju nikakvog konkretnog kanala, treće strane niti popisa računa. Upravljanje stanjem, emitiranje i protokolske konstante nalaze se u čistom skriptomodulu [user](../user/), a konkretne mogućnosti registriraju se po potrebi putem `use(...)`:

- [AuthAccount](../AuthAccount/): popis višestrukih računa, prebacivanje, odjava i uklanjanje
- [AuthMail](../AuthMail/): prijava e-poštom s lozinkom, registracija i reset lozinke
- [AuthSms](../AuthSms/): prijava mobilnim brojem s lozinkom, prijava SMS kodom za provjeru, registracija i reset lozinke
- [AuthOauth](../AuthOauth/): autentička prijava trećoj strani putem računa

## Učitavanje i prebacivanje

- Prilikom otvaranja paralelno se čitaju računi i učitava sučelje. Ako već postoji snimak računa, izravno se prelazi na odgovarajući korak.
- Traka s karticama, podizbornici i polja za unos trenutačnog koraka učitavaju se paralelno, dijeleći jedan [Load](../Load/). Pri prebacivanju načina prijave već učitana traka s karticama ostaje upotrebljiva, a nakon napuštanja koraka zakašnjeli rezultati se zanemaruju.
- Kada je omogućena prijava putem treće strane, gumb za ovlaštenje i obrazac za prijavu učitavaju se paralelno. Čim obrazac postane upotrebljiv, može se unositi. Ako učitavanje gumba za ovlaštenje ne uspije, može se pojedinačno ponoviti. Samo kada je dostupna isključivo prijava putem treće strane, ona prikazuje obavijest o učitavanju.
- Pozivni broj mobitela, verifikacijski kod i sadržaj uvjeta učitavaju se po potrebi. Pri ponovnom prebacivanju na već učitani način prijave izravno se koristi keš.

## Osnovna upotreba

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

- Kada je aktiviran samo jedan način prijave (npr. registriran je samo `AuthMail`), traka za prebacivanje `TabLine` ne prikazuje se na vrhu.
- Kada je za registraciju ili reset lozinke dostupno samo jedno sredstvo, klikom se neposredno prelazi na odgovarajući obrazac, preskačući stranicu za odabir sredstva; kod dva ili više sredstava prikazuje se dinamična stranica za odabir; kada nema dostupnih sredstava, ulaz je skriven.
- Kada `AuthAccount` nije registriran, otvaranjem se neposredno prelazi na obrazak za prijavu, bez gumba za povrat na popis računa.
- Za izolirane samostalne instance koristi se `authBind()`, koji vraća `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Demonstracija i prekidači funkcionalnosti

Stranica za demonstraciju nudi pet prekidača: „Upravljanje računima", „E-pošta", „Lozinka za mobitel", „SMS" i „Prijava putem treće strane". Oni u stvarnom vremenu pozivaju `use(...)` za prebacivanje registriranih dodataka, čime se provjeravaju promjene u navigacijskoj traci, stranicama za odabir kanala registracije/ponovnog postavljanja lozinke te popisu računa.
