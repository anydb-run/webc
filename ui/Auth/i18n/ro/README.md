# Obol modular de autentificare și conturi

`Auth` gestionează dialogurile de autentificare, înregistrare și resetare a parolei, precum și orchestrarea fluxurilor încorporate, neconținând în sine nicio implementare a unor canale specifice, platforme terțe sau liste de conturi. Gestionarea stării, difuzarea și constantele de protocol se află în modulul de script pur [user](../user/); capacitățile concrete se înregistrează la cerere prin `use(...)`:

- [AuthAccount](../AuthAccount/): listă multi-cont, comutare, ieșire și eliminarea contului
- [AuthMail](../AuthMail/): autentificare prin adresă de e-mail și parolă, înregistrare și resetare a parolei
- [AuthSms](../AuthSms/): autentificare prin telefon și parolă, autentificare prin cod SMS de verificare, înregistrare și resetare a parolei
- [AuthOauth](../AuthOauth/): autentificare prin autorizare cont terț

Când nu este înregistrat sau când pașul corespunzător nu este deschis, nu se încarcă `InputPhone`, `DropBar`, `DropChoice`, `ManageList`, `Pop`, `Scroll`, `Avatar`, `TabLine`, `InputCode` și `BoxMd`; în timpul încărcării se afișează uniform [Load](../Load/).

## Utilizare de bază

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

- Când se activează o singură metodă de autentificare (de exemplu, doar `AuthMail` este înregistrat), bara de comutare `TabLine` nu este afișată în partea de sus.
- Când pentru înregistrare sau resetarea parolei este disponibil un singur canal, la atingere se accesează direct formularul corespunzător, ocolind pagina de selecție a canalului; la două sau mai multe canale se afișează o pagină de selecție dinamică; în absența oricărui canal, intrarea este ascunsă.
- Când `AuthAccount` nu este înregistrat, la deschidere se accesează direct formularul de autentificare, fără a se afișa butonul de revenire la lista de conturi.
- Pentru instanțe izolate independent se folosește `authBind()`, care returnează `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Demo și comutatoare de capacități

Pagina de demo oferă cinci comutatoare: «Administrare conturi», «E-mail», «Telefon cu parolă», «SMS», «Autentificare terță», care apelează în timp real `use(...)` pentru a comuta plugin-urile înregistrate, pentru a verifica modificările din bara de navigație, paginile de selecție a canalului pentru înregistrare/resetare și lista de conturi.
