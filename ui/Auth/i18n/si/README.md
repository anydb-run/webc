# පුළුල් කර හැකි ලොගින් සහ ගිනිමිටු shell

`Auth` ලොගින්, ලියාපදිංචි, password reset popup සහ embedded flow orchestration වලට වගකියයි, එහි තමන් specific channel, third-party platform හෝ account list implementation කිසිවක් අඩංගු නොවේ. State management, broadcast සහ protocol constants pure script module [user](../user/) හි පිහිටා ඇත, specific capabilities `use(...)` මගින් අවශ්‍ය විට ලියාපදිංචි කෙරේ:

- [AuthAccount](../AuthAccount/)：බහු ගිනිමිටු ලැයිස්තුව, switch, logout සහ remove
- [AuthMail](../AuthMail/)：email password login, registration සහ password reset
- [AuthSms](../AuthSms/)：mobile password login, SMS verification code login, registration සහ password reset
- [AuthOauth](../AuthOauth/)：තෘතීය පාර්ශ්ව ගිනිමිටු OAuth ලොගිං

## පූරණය සහ මාරුව

- විවෘත කිරීමේදී ගිණුම සහ පූරණ මුහුණත සංග්‍රහීතව කියවයි. ගිණුම් ඡායාරූපයක් දෘෂ්‍ය සම්පය වේම අදාල පියවරට කුඩුකර ඇතුළු වේ.
- ප්‍රතිශ්‍තිත පියවරේ ටැබ් තීරුව, උඩු මෙනුව සහ ඇතුළත් කිරීමේ සටහන සංග්‍රහීතව පූරණය වන අතර, එකම [Load](../Load/) එක හිමි කර ගනී. පුරනය වීමේ ක්‍රමය මාරු කිරීමේදී, පූරණ වූ ටැබ් තීරුව දළයෙන් ක්‍රියාත්මක කළ හැක. පියවරෙන් ඉවත් වූ පසු ප්‍රමාදව ලැබෙන ප්‍රතිඵල නොසලකා හරියි.
- තෙවන පාර්ශ්වයේ පුරනය වීම සබල කිරීමේදී, අනුමත කිරීමේ බොත්තම සහ පුරනය වීමේ පෝරමය සංග්‍රහීතව පූරණය වේ. පෝරමය භාවිතා කළ හැකි වන විට සැරඹ ඇතුළත් කිරීම. අනුමත කිරීමේ බොත්තම පූරණය අර්ධහඟ වූ විට වෙනම නැවත උත්සාහ කර හැක. තෙවන පාර්ශ්වයේ පුරනය වීම පමණක් භාවිතා කළ හැකි විට, ඒ වන පූරණ විනිශ්චය දැක්වීම.
- ජංගම දුරකථන ප්‍රදේශ අංක, තහවුරු කිරීමේ කේතය සහ ගිවිසුම් අන්තර්ගතය අවශ්‍ය වන විට පූරණය වේ. පූරණ කළ පුරනය වීමේ ක්‍රමය නැවත මාරු කිරීමේදී, කැෂ් ප්‍රතිඵල නැවත භාවිතා කරයි.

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
