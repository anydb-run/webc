# ප්‍රවේශ වීම, ලියාපදිංචි කිරීම සහ බහු-ගිණුම් මාරුව

`webc add Auth` ධාවනය කරන්න; අභ්‍යන්තර සැකසුම් පිටුවක් අවශ්‍ය නම් `webc add UserConf` ද ධාවනය කරන්න. මුලින් ගිණුම් කළමනාකරණ අතුරුමුහුණත බැඳ, ඉන්පසු කුමන ප්‍රවේශ ක්‍රම විවෘත කරන්නේද යන්න තෝරන්න. ඊමේල්, දුරකථන පාස්වර්ඩ්, SMS සහ තෙවන පාර්ශ්ව අනුමැතිය ස්වාධීනව සක්‍රිය කළ හැක.

ගිණුම් තත්ත්වය වෙන් වෙන්ව අනුගමනය කළ හැක. ප්‍රවේශ කවුළුව විවෘත කළ හෝ අන්තර්නිවිෂ්ට දෘශ්‍යයක් සවි කළ විට පමණක් ෆෝමය සහ ගිණුම් ලැයිස්තුව බාගත වේ; බලා සිටින විට `Load` පෙන්වයි. පොප්-අප් වහා දැන් ප්‍රමාද වූ මොඩියුල් සවි නොවේ.

## ගිණුම් කළමනාකරණය ආරම්භ කිරීම

`init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` හි පළමු පරාමිති පහ යෙදුම සපයන ශ්‍රිත වේ. නිදර්ශනයේ `initSettings` යනු [UserConf](https://webc.site/zh/ui/UserConf) හි `init` ශ්‍රිතයයි. හයවැනි පරාමිතිය සැකසුම් පිටුව සවි කිරීමේ ශ්‍රිතයකි; එය නොදුන් විට සැකසුම් ප්‍රවේශය සඟවයි. හත්වැනි පරාමිතිය පරිශීලක ගිවිසුමේ Markdown ලිපිනයයි. ගිවිසුම පමණක් අවශ්‍ය නම් හයවැනි පරාමිතියට `undefined` යවන්න.

```js
const settings = initSettings(loadProfile).push(nameField(rename)),
  offAccounts = init(
    accountLi,
    switchAccount,
    signout,
    signoutAll,
    forget,
    settings,
    '/legal/$LANG/terms.md'
  ),
  offEmail = setEmail(loginEmail),
  offWatch = onAuth(renderUser, showError),
  user = await authOpen()

if (user) {
  const [, name] = user
  showName(name)
}
```

## ගිණුම් සැකසුම්

වත්මන් ගිණුමේ සහ වෙනත් ප්‍රවේශ වූ ගිණුම්වල ක්‍රියා මෙනු තුළ «සැකසුම්» පෙන්විය හැක. එය ක්ලික් කළ විට තෝරාගත් ගිණුමේ තොරතුරු වත්මන් ප්‍රවේශ අනන්‍යතාව රඳවා ගෙන එකම පොප්-අප් ස්තරය තුළ විවෘත වේ. ඉහළ වම් කෙළවරින් ලැයිස්තුවට ආපසු යන්න; පහළ විවෘත බොත්තමින් පොප්-අප් වහන්න. පිටවී ගිය ගිණුම්වල සැකසුම් ප්‍රවේශයක් නොමැත.

`settings(dom, uid, refresh, onBack)` පරිශීලක ID අනුව සවි කර විසන්ධි කිරීමේ ශ්‍රිතයක් ආපසු ලබා දෙයි. අභිරුචි සැකසුම් පිටුවක් `onBack()` කැඳවා ගිණුම් ලැයිස්තුවට ආපසු යයි. තොරතුරු සාර්ථකව සුරැකූ පසු ගිණුම් ලැයිස්තුව යාවත්කාලීන කිරීමට `refresh()` කැඳවන්න. [UserConf](https://webc.site/zh/ui/UserConf) භාවිතයෙන් ඡායාරූපය, පරිශීලක නාමය, ඊමේල් කිහිපයක්, දුරකථන අංක කිහිපයක්, පාස්වර්ඩය සහ අභිරුචි ක්ෂේත්‍ර අනුපිළිවෙළට එකතු කළ හැක. ප්‍රදර්ශනයේ පරීක්ෂණ කේතය `123456` වන අතර මුල් පාස්වර්ඩය `demo` ය. වෙනස්කම් වත්මන් පිටුවේ පමණක් රඳවාගනී.

## සාර්ථක ප්‍රවේශයෙන් ආපසු ලැබෙන්නේ කුමක්ද

ඊමේල් පාස්වර්ඩ්, දුරකථන පාස්වර්ඩ්, SMS පරීක්ෂණ කේත සහ තෙවන පාර්ශ්ව ප්‍රවේශය සාර්ථක වූ විට සෑම අවස්ථාවකම `[uid, name]` ආපසු ලැබේ. ලියාපදිංචි වී ප්‍රවේශ වීමෙන් හෝ ගිණුම් මාරු කිරීමෙන් ද මෙම අගයන් දෙක ලැබේ. `uid` යනු සේවාදායකය විසින් පිරිනමන ධන පූර්ණ සංඛ්‍යා පරිශීලක ID එකක් වන අතර `name` යනු උපනාමයේ පෙළයි. අතුරුමුහුණත උපනාමය පෙන්වන නමුත් ගිණුම් ක්‍රියා සඳහා සෑම විටම `uid` භාවිත කරයි.

- `loginEmail(email, password)` සාර්ථක වූ විට `[1, 'Mira']` ආපසු ලබා දෙයි.
- `loginPhone(phone, password)` සහ `loginSms(phone, code)` එකම ගිණුමට ප්‍රවේශ වන විට දෙකම `[4, 'Noah']` ආපසු ලබා දෙයි.
- `authorize(type_id, uid)` WeChat අනුමැතිය සාර්ථක වූ විට, උදාහරණයක් ලෙස `[1042, '林夏']` ආපසු ලබා දෙයි.

ඉහත දත්ත ප්‍රදර්ශන සඳහා පමණි. සියලු පසුපස කැල්බැක් සෘජුවම ප්‍රතිඵල ආපසු ලබා දිය හැකි අතර, එම ප්‍රතිඵලයක් බවට විශ්ලේෂණය වන Promise එකක් ද ආපසු ලබා දිය හැක. ප්‍රවේශය සාර්ථක වූ විට සේවාදායකය විසින් සැසියක් දැනටමත් ස්ථාපිත කර ඇති බැවින්, ඊළඟ `accountLi()` ප්‍රශ්නයට එකම `uid` සහ `name` කියවිය හැකි අතර එම පේළියේ තත්ත්වය `CURRENT` වේ.

## ගිණුම් ලැයිස්තුවෙන් ආපසු ලැබෙන්නේ කුමක්ද

`accountLi()` ගිණුම් පේළි ඇරේ එකක් ආපසු ලබා දෙයි; සෑම පේළියක්ම `[uid, name, state, method, account?, avatar?]` ආකාරයෙන් වේ. වාර්තා නොමැති විට `[]` ආපසු ලැබේ. ප්‍රශ්නය අසාර්ථක වූ විට දෝෂයක් විසි වන අතර අතුරුමුහුණත නැවත උත්සාහ කිරීමේ විකල්පය සපයයි.

```js
const rows = [
  [1042, 'ලින් ෂියා', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` සහ `name` ප්‍රවේශ ප්‍රතිඵලයට අනුරූප වේ. සෑම පරිශීලකයෙකුටම එක් පේළියක් වේ. එකම දුරකථන අංකයක් පාස්වර්ඩ් ප්‍රවේශයෙන් SMS ප්‍රවේශයක් බවට වෙනස් කළ විට, මුල් පේළියේ `method` යාවත්කාලීන වේ.
- `state` ගිණුම් තත්ත්වය දක්වයි. `CURRENT`（2） වත්මන් ගිණුම වන අතර, `SIGNIN`（1） වෙනත් ප්‍රවේශ වූ ගිණුමක් වන අතර, `EXITED`（0） පිටවී ගිය ගිණුමක් වේ. වැඩිම වශයෙන් එක් පේළියක් පමණක් වත්මන් ගිණුම විය හැක.
- `method` යනු ප්‍රවේශ ක්‍රමයේ සංඛ්‍යා අංකනයයි. ඊමේල් සඳහා `EMAIL`（1）, දුරකථන පාස්වර්ඩ් සඳහා `PHONE`（5） සහ SMS සඳහා `SMS`（4） වේ. තෙවන පාර්ශ්ව ප්‍රවේශය සඳහා `setProvider` තුළ ඇති වේදිකා ID එක කෙළින්ම දක්වන්න.
- `account` යනු ඊමේල් හෝ දුරකථන අංකයේ පෙළයි; එය ලැයිස්තුවේ පෙන්වීමට සහ නැවත ප්‍රවේශ වන විට පෙර පිරවීමට භාවිත වේ. දුරකථන අංකවල කලාප කේත සහ ඉදිරිපෙළේ ශුන්‍ය රඳවා ගනී. ගිණුම සහ උපනාමය එකම වන විට එක් වරක් පමණක් පෙන්වයි.
- `avatar` යනු විකල්පික [ඡායාරූප](https://webc.site/zh/ui/Avatar) රූප ලිපිනයකි. තෙවන පාර්ශ්ව ගිණුමක ඡායාරූපයක් ඇත්නම් පස්වැනි කොටුව හිස් පෙළක් ලෙස තබන්න; ඡායාරූපයක් නැති විට සිව්වැනි කොටුවෙන්ම අවසන් කළ හැක. ලිපිනයක් නොයැවූ හෝ බාගත කිරීම අසාර්ථක වූ විට ඡායාරූපය, උපනාමයේ පළමු අක්ෂරය හෝ ස්ථානගත රූපය නොපෙන්වයි. ඡායාරූපය පේළියේ අග සිට පෙන්වන අතර පිටවී ගිය ගිණුම්වල ඡායාරූප අළු පැහැයෙන් පෙන්වයි.

උදා: `[1042, 'ලින් ෂියා', CURRENT, 15]` හි, `1042` යනු භාවිතාකරු අදාළ කරන අතර `15` යනු වීචැට් අදාළ කරයි. බැක්-ඒන්ඩ් විසින් ජාල අන්යකතාවය (platform ID) පමණක් ආපසු ලබා දේ. ලැයිස්තුව සහ ලොගින් බොත්තම `setProvider` හි ජාල නාමය පොදුවේ භාවිතා කරයි. චීන භාෂාවේදී 「වීචැට්」 ද, ඊංග්‍රීෂ් භාෂාවේදී 「WeChat」 ද ප්‍රදර්ශනය වේ. අතුරු මුහුණතේ භාවිතාකරු ID හෝ ජාල ID ප්‍රදර්ශනය නොවේ.

## මාරු කිරීම, පිටවීම සහ ඉවත් කිරීම

- `switchAccount(uid)` ප්‍රවේශ වූ ගිණුමකට මාරු වේ හෝ වත්මන් ගිණුමට ඇතුළු වේ; සාර්ථක වූ විට `[uid, name]` ආපසු ලබා දෙයි.
- `signout(uid)` එක් ගිණුමකින් පිටවේ; සාර්ථක වූ විට `ACCEPTED` ආපසු ලබා දෙන අතර එම පේළිය රඳවා ගෙන තත්ත්වය `EXITED` බවට වෙනස් කරයි.
- `signoutAll()` මෙම උපාංගයේ සියලු ගිණුම්වලින් පිටවේ; සාර්ථක වූ විට `ACCEPTED` ආපසු ලබා දෙන අතර සියලු වාර්තා රඳවා ගනී.
- `forget(uid)` මෙම උපාංගයේ ලැයිස්තුවෙන් පිටවී ගිය ගිණුමක ප්‍රදර්ශන වාර්තාව සේවාදායකයෙන් ඉවත් කරයි; සාර්ථක වූ විට `ACCEPTED` ආපසු ලබා දෙයි. පරිශීලකයාට තවමත් නැවත ප්‍රවේශ විය හැක.

`ACCEPTED` හි අගය `1` වේ. ඉහත ක්‍රියා ප්‍රතික්ෂේප වූ විට `REJECTED`（0） ආපසු ලැබෙන අතර ඉල්ලීම අසාමාන්‍ය වූ විට දෝෂයක් විසි වේ. ක්‍රියාව සිදු වන අතරතුර බොත්තමේ ස්ථානයේ [Load](https://webc.site/zh/ui/Load) ඇනිමේෂනය පෙන්වයි. සාර්ථක වූ පසු ලැයිස්තුව නැවත ප්‍රශ්නය කරන අතර අසාර්ථක වූ විට නැවත උත්සාහ කිරීමට ඉඩ සලසයි.

පොප්-අප් වහා දැන් අතුරුමුහුණතේ බලා සිටීම පමණක් අවසන් වේ. දැනටමත් යවා ඇති ප්‍රවේශ, ලියාපදිංචි, පාස්වර්ඩ් ප්‍රතිස්ථාපනය, මාරු කිරීම, පිටවීම සහ ඉවත් කිරීමේ ක්‍රියා දිගටම සිදු වේ. සැසි වෙනස්කම් සාර්ථක වූ පසු Auth තවමත් අනුගමනය කරන ගිණුම් ලැයිස්තුව යාවත්කාලීන කර අනෙකුත් ටැබ්වලට දැනුම් දෙයි. `send` කැල්බැක් එකට පමණක් `AbortSignal` ලැබේ.

## අවශ්‍යතාව අනුව ප්‍රවේශ ක්‍රම සක්‍රිය කිරීම

සෑම channel එකකටම වරක් configure කරනවා. Login verify fail වුණා `REJECTED` (0) return කරනවා, account register වෙලා නැත්තම් `NOT_REGISTERED` (-1) return කරනවා, request exception වුණා error throw කරනවා. Constants ඔක්කොම `./ui/Auth/_.js` එකෙන් import කරනවා.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` email password login enable කරනවා.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` SMS සහ phone password login දෙකම එක වරකේ configure කරනවා.
- Phone password විතරක් තියෙනවා නම් `setSms(undefined, loginPhone)` call කරන්න. SMS විතරක් තියෙනවා නම් `setSms(loginSms, undefined, sendSms)` call කරන්න. Login page එක [TabLine](https://webc.site/zh/ui/TabLine) භාවිතා කරලා channel switch කරනවා. Phone login methods දෙකම enable කරලා තියෙනවා නම්, 「ජංගම Login」 ටික එහෙම [DropChoice](https://webc.site/zh/ui/DropChoice) එකෙන් switch කරනවා. Title unchanged, arrow එකෙන් current method indicate කරනවා. Phone number keep කරනවා, password සහ verification code clear කරනවා.
- නැවත configure කරද්දී channel එක whole replace වෙනවා. `offEmail()`, `offSms()` හෝ `offProvider()` call කරලා callback group එක whole deregister කරන්න පුළුවන්.

## Phone Area Code

Phone password login, SMS login, registration සහ password reset ඔක්කොම [InputPhone](https://webc.site/zh/ui/InputPhone) share කරනවා. Area code, region name හෝ two-letter region code ටිප් කරලා filter කරන්න පුළුවන්, ඔව්බෝ full number එක phone field එකේ paste කරන්න පුළුවන්. Login method හෝ UI language switch කරද්දී ටිප් කරපු number සහ area code keep වෙනවා.

Auth `setName('auth')` call කරලා, last entered phone number, area code සහ region local device එකේ localStorage `webc:phone:auth` save කරනවා. Same-origin tabs අතර sync වෙනවා, passwords සහ verification codes save නෑ. Specific account එකේ නැවත login කරද්දී priority එකෙන් fill කරනවා. Record එකක් නැති වෙද්දී, current UI language එක මතකින් default area code infer කරනවා. Phone number clear කරද්දී area code keep වෙනවා. Shared device එකේ අයට saved numbers ටික දකින්න පුළුවන්.

Phone callbacks ඔක්කොම plus sign සහ area code සහිත string receive කරනවා. උදා: +86 select කරලා `13800000000` ටිප් කරපා, send කරද්දී `sendSms(SMS, '+8613800000000', signal)` call කරනවා, verify කරද්දී `loginSms('+8613800000000', '123456')` call කරනවා. Account list එකටත් මේ format එකෙන් fill කරනවා. Area code switch කරද්දී verification code clear කරනවා, original number එකට වලිං switch කරපා original resend countdown continue කරන්න පුළුවන්.

## Registration සහ Password Reset

Email සහ phone දෙකම මෙතැන callback format share කරනවා. `account` නම් current channel එකේ email හෝ phone number, `code` නම් leading zeros preserve කරලා තියෙන verification code string. Verify fail වුණාම `REJECTED` return වෙනවා, request exception වුණාම error throw කරනවා.

- `send(kind, account, signal)` success වුණාම next allowed send එකට තව තත්පර return කරනවා. Demo default එකේ `60` return කරනවා, production integration එකේදී server එකෙන් හම්බවෙන තත්පර භාවිතා කරනවා. `kind` නම් SMS login `SMS` (4), registration `SIGNUP` (2) හෝ password reset `RESET` (3). [InputCode](https://webc.site/zh/ui/InputCode) purpose, channel සහ account අනුව separately timer run කරනවා, sending කරද්දී සහ countdown තුළ send button disable කරනවා.
- `reset(account, newPassword, code)` success වුණාම `ACCEPTED` return කරනවා. මේ channel එකට verification code send සහ password login දෙකම simultaneously configure කරන්න ඕන. Success වුණාට පස්සේ මේ channel එකේ password login page එකට back වෙනවා.
- `signup(account, name, password, code)` register කරලා login කරනවා, success වුණාම `[uid, name]` return කරනවා. මේ channel එකට verification code send simultaneously configure කරන්න ඕන. Login `NOT_REGISTERED` return කරද්දී registration flow එකට enter කරන්න පුළුවන්. Registration විතරක් enable කරද්දී `setEmail(loginEmail, send, undefined, signup)` call කරන්න පුළුවන්.
- Register හෝ password reset click කරද්දී, මේ operation එකට available channels ටික අනුව entry determine කරනවා. දෙකම support කරද්දී මුලින් phone හෝ email select කරනවා, එකක් විතරක් available වෙද්දී direct fill කරනවා, available channel එකක්වත් නැති වෙද්දී entry hide කරනවා. Selection page එකට back වුණාට පස්සේ email සහ phone number separately keep කරනවා. Password field [InputPassword](https://webc.site/zh/ui/InputPassword) reuse කරනවා.
- `agreementUrl` provide කරලා තියෙනවා නම්, register button එකේ below 《User Agreement》 show කරනවා. Click කරද්දී [BoxMd](https://webc.site/zh/ui/BoxMd) through document open කරනවා, address එකේ `$LANG` current language එකෙන් replace වෙනවා. Agreement close කරද්දී original form සහ verification code countdown keep කරනවා. Address omit කරලා තියෙනවා නම් whole row hide කරනවා.

## තෘතීය පාර්ශ්ව Login

`setProvider(authorize, provider_li)` list order එකට platforms display කරනවා. Authorization callback `authorize(type_id, uid)`.

- Platform button click කරද්දී `uid` `0` වෙනවා. Logged-out account එකකින් re-authorize කරද්දී, එතැන row එකේ numeric user ID pass කරනවා, එක platform එකක multiple accounts වෙන් කරන්න.
- Authorization success වුණාම `[uid, name]` return කරනවා. උදා: user 「ලින් ෂියා」 WeChat through login කළා, main line එකේ 「ලින් ෂියා」 show වෙනවා, secondary line එකේ 「WeChat」 show වෙනවා.
- User authorization cancel කරද්දී direct `return` හෝ `null` return කරනවා. Popup original page, filled content සහ original prompt keep කරනවා, retry කරන්න පුළුවන්. Explicitly `NOT_REGISTERED` return කරන්න ඕන registration flow එකට enter කරන්න.
- Platform type ID server-side account record එකේ `method` එකට match වෙනවා, `1` සිට `5` avoid කරලා non-repeating positive integers භාවිතා කරනවා.

```js
const offProvider = setProvider(authorize, [
  ['කම්පැනි Account', 'CompanyLogin', 21],
  ['පාට්නර්', 'PartnerLogin', 22]
])
```

Row එකක් `[display name, CSS class name, type ID]`. Icons සඳහා SVG background image භාවිතා කරනවා. Same class name [DropBar](https://webc.site/zh/ui/DropBar) inline button සහ [DropGrid](https://webc.site/zh/ui/DropGrid) popup panel දෙකටම apply කරනවා.

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` වේදිකා නවයකට උෂ්ම ලැයිස්තුවක් සපයන අතර, අදාළ සිල් ඉම්පෝට් කරයි. ව්‍යාපාරික අවශ්‍යතා අනුව ආකාර ID තෝරා, අනුපිළිවෙලට සැකසීමට හා වෙනස් කිරීමට හැකිය. සම්පූර්ණයෙන්ම ආන්ද්‍රිකව වෙනස් කිරීමට නම් `setProvider` ඉම්පෝට් කර ඔබේම සිල් සපයන්න ප්‍රමාණවත් ය.

## සැසිය හා ඒකාබද්ධ කිරීම

- `onAuth(renderUser, showError?)` මුල් භාගායනය විනාදාන කිරීමේදී ගිණුම විමසයි; පසුව වර්තමාන පරිශීලක ID සහ ලැයිස්තුව `renderUser(uid, rows)` වෙත සැපයේ. වර්තමාන ගිණුමක් නොමැති විට ID `0` වේ. විමසුම මෙරුණා වූ විට `showError(error)` මිදමක්ම අමතයි. ක්‍රියානු දෙකකටම නිවාර්තතාවයක් අවශ්‍ය නොවේ.
- `setBroadcast('app:auth')` එකම මූලයේ ටැබ් සඳහා ඒකාබද්ධ කිරීම සක්‍රීය කරයි. චානාලය නවීකරණ දැනුම් දීමක් මිදමක්ම යවයි; පිටුව සෑම එකක්ම තමන්ගේ ගිණුම විමසා ගනී. යෙදුම වෙනම ස්ථානයක සැසිය වෙනස් කළ පසු `await authRefresh()` අමතයි. එය මෙම නවීකරණය සම්පූර්ණ වන තෙක් බලා සිටී; ලැයිස්තුව `onAuth` හරහා සැපයේ.
- `init`, `onAuth` සහ `setXxx` එක එක ටිප් එක සෑම දෙකක්ම ස්වාධීන පිරිසැලසුම් ශාන්තකරණ ශ්‍රිතයක් ආපසු ලබා දේ. පිටුවෙන් පිටවන විට `offWatch()` අමතයි භාගායනය ඉවත් කරයි. යෙදුම මාරු කරන විට `offAccounts()`, `offEmail()` ආදිය අමතයි පිරිසැලසුම් නිපුණා කරයි.
- ස්වාධීන ලොගින් ඉන්ස්ටාන්ස් එකක් අවශ්‍ය විට නාමකරණ ආපසු-දීම `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')` භාවිතා කරයි. `methods(channel)` එම චානාලය සඳහා ක්‍රියානු සංයුජයක් ආපසු ලබා දේ; `providerLi()` `[අනුමතකරණ ශ්‍රිතය, වේදිකා ලැයිස්තුව]` ආපසු ලබා දේ; `renderAvatar` ගිණුම් මුහුණ අඳි කරයි; `phone_name` දුරකථන අංකයේ ද්‍රාෆ්ට් නමයි. ස්වාධීන ඉන්ස්ටාන්ස් එකේ `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` ආපසු ලබා දේ; ඔත්තේප්තියේ මූලික ආපසු-දීම `setEmail`, `setSms`, `setProvider` සමඟ යෙදුම්-පරිදාය ඉන්ස්ටාන්ස් එක බෙදා ගනී.

## ඡායාවාහිනී හා ඇතුළත් කිරීම

`authOpen(dom?)` [Box](https://webc.site/zh/ui/Box) ට බැඳ ඇත; පෙරතරයක් නොහැගෙන විට පිටුවේ මූලික නූඩ් වෙත සහනය කරයි. ලොගින් හෝ මාරු කිරීම සාර්ථක වූ විට `[uid, name]` ආපසු ලබා දේ; වසා දැමීම, අවමත කිරීම හෝ තවම ආරම්භ කර නොමැති විට `false` ආපසු ලබා දේ. වසා දැමූ පසු මූලිකතාවය ආපසු ලබා ගනී. පිටුව අභිබවා ගිය විට ඡායාවාහිනී අතපාසානව වසා දැමීමට නම් `const [result, close] = authDialog(dom)` අමතයි, `await result` හරහා එකම ප්‍රතිඵලය ලබා ගත හැක.

ඇතුළත් කිරීමේදී මූලික ආපසු-දීම `Auth` භාවිතා කරයි. `const unmount = Auth(dom, onDone)` අමතයි සහනය කරයි; සාර්ථක වූ විට විෂකරණීය ක්‍රියානු `onDone([uid, name])` ධාවනය වේ. පිටුවෙන් පිටවන විට `unmount()` අමතයි.

## ඉල්ලුමක් ලොගින් අවශ්‍ය විට ස්වයංක්‍රීයව ඡායාවාහිනී පෙන්නීම

`webc add api` ධාවනය කර, යෙදුම් අපද්ධියේ [init(url)](https://webc.site/zh/ui/api) අමතයි. පෙරතර පිරිසැලසුම [Auth.hix](https://webc.site/zh/ui/Auth.hix) හරහා `NeedSignin` ප්‍රතිකාරනය කරයි. සමපාදන ඉල්ලුම් සෑම එක් ඡායාවාහිනී එකක් බෙදා ගනී; ඉල්ලුම් සෑම එකක්ම තම මුල් දෝෂය තබා ගනී. ලොගින් කළ පසු ව්‍යාපාරය නැවත උත්සාහ කරන්නේද යන්න තීරණය කරයි. ස්වාධීන ලොගින් කොටුව ටිදුරක්ම භාවිතා කරන විට RPC පිරිසැලසුමක් අවශ්‍ය නොවේ.

ජනනය කරන ලද ලොගින් RPC ගිණුම් අන්තර්ගාතයට බැඳීමේදී මූලික ආපසු-ලබාදීම තබා ගන්න. ලොගින් අන්තර්ගාතය සංචාරක අමතා ගැනීමට ඉඩ දිය යුතුය.

```js
setEmail(loginRpc)
```

## පරීක්ෂා ගිණුම සහ මුරපද

පරීක්ෂාව සැබෛක සේවා ට සම්බන්ධ නොවේ; සැබෛක මුරපද ඇතුළත් නොකරන්න. 「පරීක්ෂා නැවත ක්‍රියාත්මක කරන්න」 ටික් කර මුලික ගිණුම ආපසු ලබා ගන්න.

- Mira · `mira@example.com` · රහස් වචනය `demo` · වත්මන් ගිණුම
- Kai · `kai@example.com` · රහස් වචනය `demo` · පිවිස සිටී; ක්ලික් කිරීමෙන් ස්විච් කළ හැක
- Alex · `demo@example.com` · රහස් වචනය `demo` · පිටවී සිටී; ක්ලික් කිරීමෙන් නැවත පිවිසිය හැක
- ඊමේල් පිවිසුම් පිටුවේ `new@example.com` සහ ඕනෑම ප්‍රදර්ශන රහස් වචනයක් ඇතුළත් කර, යොදාපෑම් කළ පසු 「ඊමේල් මඟින් ලියාපදිංචි වීම」 තෝරන්න. ඊමේල් දැනටමත් පුරවා ඇත; නාමය සහ රහස් වචනය ඔබ තෝරාගත යුතුයි. දුරකථන පිවිසුම සඳහා +86 තෝරා `13800000000` ඇතුළත් කර, රහස් වචනය `demo` ලෙස සකසන්න; SMS පිවිසුමට ද ස්විච් කළ හැකිය. ලියාපදිංචිය, රහස් වචනය නැවත සකස් කිරීම සහ SMS පිවිසුම සඳහා ප්‍රදර්ශන සත්‍යාපන කේතය `123456` වේ. යවන අතරතුර Load ඇනිමේෂනය පමණක් පෙන්වන අතර, යවන කාලය තුළ සහ තත්පර 60ක නැවත යැවීමේ ගණන් කිරීම අතරතුර යැවීමේ බොත්තම අක්‍රියයි. සාර්ථකව යවන ලද පසු බොත්තම තුළ 「සත්‍යාපන කේතය යවා ඇත」 යන්න සහ ඉතිරි තත්පර පෙන්වන අතර, ඇතුළත් කිරීමේ ක්ෂේත්‍රය තවදුරටත් පුරවාගත හැක.
- තෙවන පාර්ශ්ව ගිණුම් හරහා සම්බන්ධ වීම සඳහා Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab සහ Facebook ලබා දී ඇත. තවත් සම්බන්ධ වීමේ ක්‍රම අත්විඳීමට පතන ඊතලය ක්ලික් කරන්න. WeChat නිරූපණ පරිශීලකයා 「ලින් සියා」 වේ. භාෂාව මාරු කිරීමෙන් වේදිකාවේ දර්ශන නාමය පමණක් වෙනස් වේ. සියලු අවසර ලබාදීම් දේශීයව අනුකරණය කර ඇත.

## බහු ටැබ් සමකරණය

එකම බ්‍රවුසරයේ ප්‍රදර්ශන පිටු දෙකක් විවෘත කර, ඒවායින් ගිණුම් ලැයිස්තුව විවෘත කරන්න. පළමු පිටුවේ Kai වෙත ස්විච් කළ විට දෙවන පිටුවේ වත්මන් ගිණුම සමකරණය වී ඉහළටම ගමන් කරයි. ගිණුමකින් පිටවීම හෝ ඉවත් කිරීම ද උත්සාහ කරන්න. පිවිසුම්, ලියාපදිංචි පත්‍රිකාවල දැනට පුරවමින් පවතින දත්ත ඉතිරි වේ.

ප්‍රදර්ශනය සඳහා එකම මූලාශ්‍රයේ ප්‍රාදේශීය ගබඩාවෙන් පසුබිම් පද්ධතිය අනුකරණය කරයි. ගිණුම් ලැයිස්තුව සංඛ්‍යාත ID, පිවිසුම් තත්ත්වය සහ පිවිසුම් ක්‍රම පමණක් බෙදාගනී. දුරකථන අංකය සඳහා වෙනම `webc:phone:auth-demo` භාවිතා වේ; 「ප්‍රදර්ශනය නැවත සකසන්න」 ක්ලික් කිරීමෙන් එය හිස් කළ හැක. නාමය සහ රහස් වචනය වත්මන් පිටුවේ මතකය තුළ පමණක් සුරැකේ; වෙනත් පිටු නිර්මාණය කරන ගිණුම් 「ප්‍රදර්ශන පරිශීලකයා」 ලෙස පෙන්වයි. නිල සම්බන්ධය සඳහා `setBroadcast` මඟින් බ්‍රොඩ්කාස්ට් චැනල් සකසන්න.

## පිවිසුම සහ ගිණුම් කළමනාකරණය

- වත්මන් ගිණුම සැවැනි පළමු ස්ථානයේ පවතී. ගිණුම් පේළිය හෝ දකුණු දිශා තීරුව ක්ලික් කිරීමෙන් එම ගිණුමට පිවිසිය හැක. පිටවී සිටින ගිණුමක් ක්ලික් කිරීමෙන් නැවත පිවිසිය හැක.
- ඩෙස්ක්ටොප් අත්හිටුවීමේදී හෝ යතුරුපුවරුවෙන් ගිණුම් පේළියට කේන්ද්‍රගත වූ විට, ක්‍රියා බොත්තම් ඡායාරූපයේම පිටතට පෙන්වයි. ස්පර්ශ උපාංගවල ක්‍රියා බොත්තම් සැමවිට පෙනෙනු ඇත. ගිණුමේ දකුණු පස ඇති පහළට ඇදෙන ත්‍රිකෝණය ක්ලික් කර 「පිටවීම」 තෝරා එම ගිණුමෙන් පිටවිය හැක. කුණු බඳුන ක්ලික් කිරීමෙන් පිටවී සිටින ගිණුම්වල පෙන්වන වාර්තා ඉවත් කළ හැක.
- ලැයිස්තුවේ පහළ දකුණු පස ඇති 「සියල්ලෙන් පිටවීම」 ක්ලික් කිරීමෙන් මෙම උපාංගයේ සියලු ගිණුම්වලින් පිටවන අතර, වාර්තා ඉතිරි කරගනී. සියල්ලෙන් පිටවූ පසු 「ගිණුමක් එක් කිරීම」 පමණක් පෙන්වයි.
- ගිණුම් ගණන වැඩි වූ විට ලැයිස්තුව වැඩිම වශයෙන් දෘශ්‍ය කවරයේ උසෙන් 40%ක් ආවරණය කරයි. රෝදය, ස්පර්ශ හෝ ස්ක්‍රෝල් තීරුව ඇදීමෙන් ලැයිස්තුව සංචාරය කළ හැක.
- වම් පස ඇති 「ගිණුමක් එක් කිරීම」 ක්ලික් කිරීමෙන් පිවිසුම් පත්‍රිකාවට පිවිසිය හැක; වම් ඉහළ කෝණයේ ආපසු තීරුව ක්ලික් කිරීමෙන් ගිණුම් ලැයිස්තුවට ආපසු යා හැක. ලියාපදිංචිය හෝ නැවත සකසන ක්‍රම දෙකක් තිබේ නම් පත්‍රිකාවේ ආපසු තීරුව මුලින් තෝරාගැනීමේ පිටුවට ආපසු ගොස්, ඉන්පසු මුල් පිවිසුම් ක්‍රමයට ආපසු යයි. SMS පිවිසුමෙන් ලියාපදිංචියට මාරු වූ පසු ආපසු ආවොත් දුරකථන අංකය ඉතිරි වන අතර සත්‍යාපන කේතය හිස් වේ.
- තෙවන පාර්ශ්ව පිවිසුම් බොත්තම් ලබාගත හැකි පළලට අනුව එකම පේළියකට සැකසේ. ප්‍රමාණවත් ඉඩ නොමැති විට 「වැඩි පිවිසුම් ක්‍රම」 ක්ලික් කිරීමෙන් සංකේත පැනලය විවෘත වේ; දිශා තීරු භාවිතයෙන් වේදිකාව තෝරා Enter ඔබා පිවිසිය හැක.
- ඊමේල් සහ දුරකථන අංක මඟින් සිදු කරන පිවිසීම අතර මාරු විය හැකිය. මාරු වන විට ඊමේල් සහ දුරකථන අංක සුරැකි කර, password සහ තහවුරු කේත හිස් කරනු ලැබේ. password ප්‍රතිස්ථාපනය සාර්ථක වූ පසු අදාළ නාලිකාවේ password පිවිසීමට ආපසු යනු ලැබේ.
