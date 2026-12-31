# Pluga logadh a-steach is clàraidh le post-d

Pluga neo-eisimeileach cainnile post-d airson [Auth](../Auth/); a' cur a-steach logadh a-steach post-d le facal-faire, seoladh còd dearbhaidh, ath-shuidheachadh facal-fàire agus gairm air ais a chlaireadh, uile ris a rèir feuma.

## Cleachdadh

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Thathar a' cur nam paramadairean a-steach a rèir an àite: `(login, send?, reset?, signup?)`.
- Ma thèid `send` no `signup` a chur seachad, thèid an t-slighe clàraidh a falach; ma thèid `login`, `send` no `reset` a chur seachad, thèid an t-slighe ath-shuidheachaidh facal-fàire a falach.
- Chan eil co-phàirt bogsa-inntrigidh post-d [Input](../Input/) air a luchdadh ach tro `import` dinimigeach, a' tachairt dìreach nuair a thèid foirm post-d fhosgladh.
- Le bhith a' gairm `off()`, faodar am pluga a chur às aig àm sam bith; ùraichidh eadar-aghaidh Auth an barra-nàbaidh agus na slighean clàraidh/ath-shuidheachaidh ann an àm fìor.
