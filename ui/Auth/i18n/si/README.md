# පුළුල් කර හැකි ලොගින් සහ ගිනිමිටු shell

`Auth` ලොගින්, ලියාපදිංචි, password reset popup සහ embedded flow orchestration වලට වගකියයි, එහි තමන් specific channel, third-party platform හෝ account list implementation කිසිවක් අඩංගු නොවේ. State management, broadcast සහ protocol constants pure script module [user](../user/) හි පිහිටා ඇත, specific capabilities `use(...)` මගින් අවශ්‍ය විට ලියාපදිංචි කෙරේ:

- [AuthAccount](../AuthAccount/)：බහු ගිනිමිටු ලැයිස්තුව, switch, logout සහ remove
- [AuthMail](../AuthMail/)：email password login, registration සහ password reset
- [AuthSms](../AuthSms/)：mobile password login, SMS verification code login, registration සහ password reset
- [AuthOauth](../AuthOauth/)：තෘතීය පාර්ශ්ව ගිනිමිටු OAuth ලොගිං

Registration නොකර හෝ corresponding step විවෘත නොකර විට, `InputPhone`, `DropBar`, `DropChoice`, `ManageList`, `Pop`, `Scroll`, `Avatar`, `TabLine`, `InputCode` සහ `BoxMd` load නොවේ. Loading process සිදුවන අතරේ [Load](../Load/) unified display වේ.

## මූලික භාවිතය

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

- Login method එකක් පමණක් active (උදා: `AuthMail` පමණක් register) විට, top `TabLine` switch bar display නොවේ.
- Registration හෝ password reset සඳහා available channel එකක් පමණක් තිබේ නම්, click කිරීමෙන් corresponding form එකට straight in වේ, channel selection page skip වේ. Channels දෙක හෝ වැඩි තිබේ නම් dynamic selection page display වේ. Available channel නොමැති විට entry hide වේ.
- `AuthAccount` register නොකර විට, open කිරීමෙන් straight login form එකට in වේ, account list වෙත return button display නොවේ.
- Independent isolated instance සඳහා `authBind()` use කරයි, return වන `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Demo සහ capability switches

Demo page එකේ "Account management", "Email", "Mobile password", "SMS", "Third-party login" switch පහක් offer වේ, real-time `use(...)` call කර registered plugins switch කරයි, navigation bar, registration/reset channel selection page සහ account list වෙනස් වීම් verify කරීමට.
