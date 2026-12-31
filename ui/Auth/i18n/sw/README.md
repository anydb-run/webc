# Mzunguko Pluggable wa Kuingia na Hesabu

`Auth` inasimamia kuingia, usajili, dirishia la upakuzaji upya wa nywila na mpangilio wa mtiririko wa ndani; mwenyewe hauna utelezi wowote wa njia maalum, jukwaa la daula ya tatu au orodha ya hesabu. Usimamaji hali, utoaji na namba sawa za muamala ziko kwenye moduli ya script safi [user](../user/); uwezo maalum hukurejistrwa kulingana na mahitaji kupitia `use(...)`:

- [AuthAccount](../AuthAccount/): orodha ya hesabu nyingi, kubadilisha, kutoka na kutoa
- [AuthMail](../AuthMail/): kuingia kwa barua pepe na nywila, usajili na upakuzaji upya wa nywila
- [AuthSms](../AuthSms/): kuingia kwa simu na nywila, kuingia kwa nambari ya uthibitisho wa SMS, usajili na upakuzaji upya wa nywila
- [AuthOauth](../AuthOauth/): kuingia kwa hesabu ya daula ya tatu

## Kupakia na kubadilisha

- Unapofungua, kusoma akaunti na kupakia kiolesura hufanyika kwa wakati mmoja. Ikiwa kuna nakasha ya akaunti iliyopo, ingia moja kwa moja katika hatua inayohusika.
- Taba, menyu ndogo na sehemu za kuingiza taarifa za hatua ya sasa hupakiwa kwa wakati mmoja, zikishiriki [Load](../Load/) moja. Unapobadilisha njia ya kuingia, taba zililopakiwa tayari bado zinaweza kutumiwa; baada ya kuondoka katika hatua hiyo, matokeo yanayofika baadaye hupuuzwa.
- Unapowasha kuingia kwa njia ya mtu wa tatu, kitufe cha idhini na fomu ya kuingia hupakiwa kwa wakati mmoja. Fomu inapokuwa tayari, unaweza kuanza kuingiza; ikiwa kitufe cha idhini hakitapakiwa vizuri, unaweza kujaribu tena kipekee. Ikiwa kuingia kwa mtu wa tatu ndiko pekee kinachopatikana, ndicho kitachoaonyesha onyesho la kupakia.
- Namba ya nchi ya simu, msimbo wa uthibitishaji na maudhui ya makubaliano hupakiwa kadiri inavyohitajika. Unapobadilisha tena njia ya kuingia iliyopakiwa tayari, hifadhi hutumika moja kwa moja.

## Matumizi ya Msingi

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

- Ikiwa njia ya kuingia moja tu inawekelezwa (kwa mfano, `AuthMail` tu imerejistrwa), sehemu ya kubadilisha ya `TabLine` haionekani kuzushi.
- Ikiwa kuna njia moja tu inayopatikana kwa usajili au upakuzaji upya wa nywila, baada ya kubofya ingia moja kwa moja kwenye fomu inayolingana, rusha ukurasa wa chaguo la njia; ikiwa kuna njia mbili au zaidi, onyesha ukurasa wa chaguo kinachobadilika; isipokuwa kuna njia inayopatikana, fikirima mlango.
- Isipokuwa `AuthAccount` imerejistrwa, baada ya kufungua ingia moja kwa moja kwenye fomu ya kuingia; kitufe cha kurejea kwenye orodha ya hesabu haionekani.
- Mfano uliojitenga unatumia `authBind()`, inarudisha `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Maonyesho na Mifugo ya Uwezo

Ukurasa wa maonyesho unatoa mifugo mitano: "Usimamaji Hesabu", "Barua Pepe", "Nywila ya Simu", "SMS", na "Kuingia kwa Daula ya Tatu", inaita `use(...)` kwa wakati halisi ili kubadilisha plugins zilizorejistrwa, kwa ajili ya kuthibitisha mabadiliko ya mstari wa uongozaji, ukurasa wa chaguo la njia ya usajili/upakuzaji upya na orodha ya hesabu.
