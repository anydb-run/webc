# Fulles de connexió i de compte intercanviables

`Auth` gestiona els quadres de diàleg i els fluxos integrats d'inici de sessió, registre i restabliment de contrasenya, sense incloure cap implementació concreta de canal, plataforma de tercers o llista de comptes. La gestió d'estat, l'emissió i les constants de protocol es troben al mòdul de script pur [user](../user/), i les capacitats específiques s'registren a demanda mitjançant `use(...)`:

- [AuthAccount](../AuthAccount/): llista de múltiples comptes, commutació, tancament i eliminació
- [AuthMail](../AuthMail/): inici de sessió amb correu electrònic i contrasenya, registre i restabliment de contrasenya
- [AuthSms](../AuthSms/): inici de sessió amb telèfon i contrasenya, inici de sessió amb codi SMS, registre i restabliment de contrasenya
- [AuthOauth](../AuthOauth/): inici de sessió per autorització de compte de tercers

Si el component no està registrat o el pas corresponent no està obert, no es carregaran `InputPhone`, `DropBar`, `DropChoice`, `ManageList`, `Pop`, `Scroll`, `Avatar`, `TabLine`, `InputCode` ni `BoxMd`; durant el procés de càrrega es mostrarà uniformament [Load](../Load/).

## Ús bàsic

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

- Quan només s'activa un mètode d'inici de sessió (per exemple, només es registra `AuthMail`), no es mostra la barra de commutació `TabLine` a la part superior.
- Quan només hi ha un canal disponible per al registre o al restabliment de contrasenya, en fer clic es passa directament al formulari corresponent, ometent la pàgina de selecció de canal; amb dos o més canals es mostra una pàgina de selecció dinàmica; si no hi ha cap canal disponible, s'amaga l'entrada.
- Quan `AuthAccount` no està registrat, en obrir-lo es passa directament al formulari d'inici de sessió, sense mostrar el botó per tornar a la llista de comptes.
- Les instàncies aïllades independents fan servir `authBind()`, que retorna `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Demostració i interruptors de capacitats

La pàgina de demostració ofereix cinc interruptors: «Gestió de comptes», «Correu electrònic», «Telèfon i contrasenya», «SMS» i «Inici de sessió de tercers», que criden en temps real `use(...)` per commutar els complements registrats, per verificar els canvis a la barra de navegació, a la pàgina de selecció de canals de registre/restabliment i a la llista de comptes.
