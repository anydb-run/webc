# လော့ဂ်အင်၊ စာရင်းသွင်းခြင်းနှင့် အကောင့်များ ဖြစ်ထွက်လဲလှယ်ခြင်း

`webc add Auth` ကို အလုပ်ဆောင်စေပါ၊ အတွင်းပိုင်း စက်ရုံ setting page လိုပါက `webc add UserConf` ကို ထပ်အလုပ်ဆောင်စေပါ။ ပထမဦးစွာ account စီမံခန့်ခွဲခြင်း interface ကို ချိတ်ဆက်ပြီးမှ ဖွင့်လှစ်မည့် login နည်းလမ်းများကို ရွေးချယ်ပါ။ Email၊ ဖုန်း password၊ SMS နှင့် third-party authorization တို့ကို သီးခြားဖြင့် ဖွင့်လှစ်နိုင်သည်။

Account status ကို သီးခြားဖြင့် subscribe လုပ်နိုင်သည်။ Login popup ကို ဖွင့်သည့်အခါ သို့မဟုတ် inline view ကို mount သည့်အခါမှ form နှင့် account စာရင်းကို load လုပ်သည်၊ စောင့်ဆိုင်းနေချိန်တွင် `Load` ကို ပြသသည်။ Popup ကို ပိတ်ပြီးနောက် နောက်ကျလာသော module များကို mount မလုပ်တော့ပါ။

## Account စီမံခန့်ခွဲခြင်း အစပျိုးခြင်း

`init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` ၏ ပထမ parameter ၅ ခုသည် app မှ ပေးသော function များဖြစ်သည်။ ဥပမာတွင် `initSettings` သည် [UserConf](https://webc.site/zh/ui/UserConf) ၏ `init` ဖြစ်သည်။ Parameter ၆ မျောသည် setting page mount function ဖြစ်ပြီး၊ ဖြတ်ပယ်လျှင် setting entry ကို ဖုံးသွားစေသည်။ Parameter ၇ မျောသည် user agreement Markdown address ဖြစ်သည်။ Agreement သာလိုပါက ၆ မျောမြောက်တွင် `undefined` ကို pass လုပ်ပါ။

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

## Account Setting

လက်ရှိ account နှင့် အခြားသော login ပြီးသော account များ၏ operation menu တို့တွင်「Setting」ကို ပြသနိုင်သည်။ နှိပ်လိုက်ပါက မူရင်း popup အတွင်း ရွေးချယ်ထားသော account ၏ profile ကို ဖွင့်ပြီး၊ လက်ရှိ login ဖခင်ကို ရှိထုန်းထားသည်။ ထိပ်ဘယ်ဘက်တွင် စာရင်းသို့ ပြန်သွားရန်၊ အောက်ဘက်တွင် ပိတ်ရန် button မှသို့ popup ကို ပိတ်သည်။ Logout ပြီးသော account များတွင် setting entry မရှိပါ။

`settings(dom, uid, refresh, onBack)` သည် user ID အရ mount လုပ်ပြီး unmount function ကို ပြန်ရရှိသည်။ Custom setting page တွင် `onBack()` ကို ခေါ်ဆိုလျှင် account စာရင်းသို့ ပြန်သွားသည်။ Profile ကို အသိင်အလျင် save ပြီးနောက် `refresh()` ကို ခေါ်ဆိုကာ account စာရင်းကို update လုပ်သည်။ [UserConf](https://webc.site/zh/ui/UserConf) ကို အသုံးပြုလျှင် avatar၊ username၊ email များ၊ phone number များ၊ password နှင့် custom field များကို အစဉ်အလာအရ ထည့်နိုင်သည်။ Demo တွင် verification code `123456` နှင့် မူရင်း password `demo` ကို အသုံးပြုထားသည်။ ပြောင်းလဲမှုများသည် current page တွင်သာ ထိန်းသိမ်းလိမ့်မည်။

## Login အောင်မြင်လျှင် ဘာ ပြန်ရယူလဲ

Email password၊ ဖုန်း password၊ SMS code နှင့် third-party login အောင်မြင်ပြီးနောက် `[uid, name]` ကို ပြန်ရရှိသည်။ Register နှင့် login၊ account ဖြစ်ထွက်လဲလှယ်ခြင်း တို့လည်း value ဤ ၂ ခုကို ပြန်ရရှိသည်။ `uid` သည် server မှ ခွဲဝေသော positive integer user ID ဖြစ်ပြီး၊ `name` သည် nickname string ဖြစ်သည်။ UI တွင် nickname ကို ပြသပြီး၊ account operation များအတွက် အမြဲ `uid` ကို အသုံးပြုသည်။

- `loginEmail(email, password)` အောင်မြင်လျှင် `[1, 'Mira']` ကို ပြန်ရရှိသည်။
- `loginPhone(phone, password)` နှင့် `loginSms(phone, code)` တို့ဖြင့် တူညီသော account သို့ login ချိန်တွင် နှစ်ခုလုံး `[4, 'Noah']` ကို ပြန်ရရှိသည်။
- `authorize(type_id, uid)` WeChat authorization အောင်မြင်လျှင် ဥပမာအားဖြင့် `[1042, 'လင်းရှား']` ကို ပြန်ရရှိသည်။

အထက်ပါသည် demo data ဖြစ်သည်။ Backend callback များအားလုံးသည် result ကို တိုက်ရိုက် ပြန်လွှတ်နိုင်သည်၊ သို့မဟုတ် result သို့ resolve થမည့် Promise ကို ပြန်လွှတ်နိုင်သည်။ Login အောင်မြင်ချိန်တွင် server သည် session ကို တည်ဆောက်ပြီးဖြစ်သင့်သည်၊ နောက်အကြိမ် `accountLi()` query မှ same `uid` နှင့် `name` ကို ဖတ်ယူနိုင်ပြီး၊ သော row ၏ status သည် `CURRENT` ဖြစ်နေသင့်သည်။

## Account စာရင်း မှ ဘာ ပြန်ရယူလဲ

`accountLi()` သည် account row array ကို ပြန်ရရှိသည်၊ row တစ်တန်းချင်း format သည် `[uid, name, state, method, account?, avatar?]` ဖြစ်သည်။ Record မရှိလျှင် `[]` ကို ပြန်ရရှိသည်။ Query မအောင်မြင်လျှင် error ကို throw လုပ်ပြီး၊ UI တွင် retry ကို ပေးပါသည်။

```js
const rows = [
  [1042, 'လင်းရှား', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` နှင့် `name` သည် login ရလဒ်နှင့် ကိုက်ညီသည်။ User တစ်ဦးလျှင် row တစ်တန်း။ Same phone number ကို password မှ SMS login သို့ ပြောင်းလဲချိန်တွင် မူရင်း row ၏ `method` ကို update လုပ်သည်။
- `state` သည် account status ကို ဖော်ပြသည်။ `CURRENT` (2) သည် လက်ရှိ account၊ `SIGNIN` (1) သည် အခြား login ပြီးသော account များ၊ `EXITED` (0) သည် logout ပြီးသော account များ ဖြစ်သည်။ Row အများဆုံး တစ်တန်းသာ current account ဖြစ်နိုင်သည်။
- `method` သည် login နည်းလမ်း၏ numeric code ဖြစ်သည်။ Email သည် `EMAIL` (1)， ဖုန်း password သည် `PHONE` (5)， SMS သည် `SMS` (4) ဖြစ်သည်။ Third-party login တွင် `setProvider` အတွင်းရှိ platform ID ကို တိုက်ရိုက် ဖြည့်ပါ။
- `account` သည် email သို့မဟုတ် phone number string ဖြစ်ပြီး၊ စာရင်းတွင် ပြသရန်နှင့် ပြန် login ချိန်တွင် ပြန်ဖြည့်ရန် အတွက် ဖြစ်သည်။ Phone number တွင် area code နှင့် leading zero များကို ထားရှိသည်။ Account နှင့် nickname တူလျှင် တစ်ကြိမ်သာ ပြသသည်။
- `avatar` သည် optional [avatar](https://webc.site/zh/ui/Avatar) image address ဖြစ်သည်။ Third-party account တွင် avatar ရှိလျှင် ၅ မျောမြောက်တွင် empty string ကို ဖြည့်ပါ၊ avatar မရှိလျှင် ၄ မျောမြောက်တွင် ဆုံးသွားနိုင်သည်။ Address မပေးသို့သော် loading မအောင်မြင်လျှင် avatar၊ nickname ၏ ဦးမည်စာ လက်ဝါး သို့မဟုတ် placeholder image ကို မပြသတော့ပါ။ Avatar သည် row ၏ အဆုံးတွင် ရှိပြီး၊ logout ပြီးသော account ၏ avatar ကို ဂရေးရောင်ဖြင့် ပြသသည်။

ဥပမာ `[1042, 'လင်းရှား', CURRENT, 15]` တွင် `1042` သည် user ကို ဖော်ပြပြီး၊ `15` သည် WeChat ကို ဖော်ပြသည်။ Backend သည် platform ID သာ ပြန်လွှတ်ပြီး၊ စာရင်းနှင့် login button တို့ `setProvider` ၏ platform နာမည်ကို မျှဝေအသုံးပြုသည်၊ Chinese တွင်「WeiXin」ဟု ပြသပြီး၊ English တွင်「WeChat」ဟု ပြသသည်။ UI တွင် user ID သို့မဟုတ် platform ID ကို မပြသပါ။

## ဖြစ်ထွက်လဲလှယ်ခြင်း၊ ချုပ်ခြင်းနှင့် ဖယ်ရှားခြင်း

- `switchAccount(uid)` ဖင့် login ပြီးသော account သို့မဟုတ် current account သို့ ဖြစ်ထွက်လဲလှယ်ပြီး၊ အောင်မြင်လျှင် `[uid, name]` ကို ပြန်ရရှိသည်။
- `signout(uid)` ဖင့် account တစ်ခုကို logout ပြီး၊ အောင်မြင်လျှင် `ACCEPTED` ကို ပြန်ရရှိကာ row ကို ထားရှိပြီး status ကို `EXITED` သို့ ပြောင်းလဲသည်။
- `signoutAll()` ဖင့် device ပေါ်ရှိ account များအားလုံးကို logout ပြီး၊ အောင်မြင်လျှင် `ACCEPTED` ကို ပြန်ရရှိကာ record များအားလုံးကို ထားရှိသည်။
- `forget(uid)` ဖင့် server မှ device စာရင်းတွင် logout ပြီးသော account ၏ display record ကို ဖယ်ရှားပြီး၊ အောင်မြင်လျှင် `ACCEPTED` ကို ပြန်ရရှိသည်။ User သည် ပြန် login လုပ်နိုင်ဆဲ ဖြစ်သည်။

`ACCEPTED` ၏ တန်ဖိုးသည် `1` ဖြစ်သည်။ အထက်ပါ operation များကို မပေးလိုက်လျှင် `REJECTED` (0) ကို ပြန်ရရှိပြီး၊ request တွင် exception ဖြစ်လျှင် error ကို throw လုပ်သည်။ Operation ချိန်တွင် button ၏ မူရင်းနေရာ၌ [Load](https://webc.site/zh/ui/Load) animation ကို ပြသသည်။ အောင်မြင်လျှင် စာရင်းကို ပြန် query လုပ်ပြီး၊ မအောင်မြင်လျှင် retry ကို ခွင့်ပြုသည်။

Popup ကို ပိတ်ခြင်းသည် UI ၏ waiting ကိုသာ ပြီးဆုံးစေသည်။ ပေးပို့ပြီးသော login၊ register၊ password reset၊ account ဖြစ်ထွက်လဲလှယ်ခြင်း၊ logout နှင့် remove operation များသည် ဆက်လက် အလုပ်ဆောင်လိမ့်မည်။ Session ပြောင်းလဲမှု အောင်မြင်ပြီးနောက် Auth သည် subscribe ပြီးဆဲ account စာရင်းကို refresh လုပ်ကာ tab အခြားများကို notify လုပ်သည်။ `send` callback (verification code ပေးပို့ရန်) သာ `AbortSignal` ကို accept လုပ်သည်။

## လိုအပ်မှုအလိုက် Login နည်းလမ်းများ ဖွင့်လှစ်ခြင်း

ချန်နယ်တစ်ခုလျှင် configure အကြိမ်တစ်ကြိမ်သာ လုပ်ရသည်။ Login verification မအောင်မြင်လျှင် `REJECTED`（0）ကို ပြန်ပို့၊ account မရှိသေးလျှင် `NOT_REGISTERED`（-1）ကို ပြန်ပို့၊ request exception ဖြစ်လျှင် error ကို throw လုပ်သည်။ constant အားလုံးကို `./ui/Auth/_.js` မှ import လုပ်ထားသည်။

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` ဖြင့် email password login ကို enable လုပ်သည်။
- `setSms(loginSms, loginPhone, send, reset?, signup?)` ဖြင့် SMS နှင့် phone password login တို့ကို တစ်ပြိုင်နက် ပြင်ဆင်သည်။
- Phone password ကိုသာ သုံးလျှင် `setSms(undefined, loginPhone)` ကို call လုပ်နိုင်သည်။ SMS ကိုသာ သုံးလျှင် `setSms(loginSms, undefined, sendSms)` ကို call လုပ်နိုင်သည်။ Login page တွင် [TabLine](https://webc.site/zh/ui/TabLine) ဖြင့် ချန်နယ်ကို ပြောင်းသည်။ Phone login နည်းလမ်းနှစ်ခုစလုံး enable ဖြစ်နေလျှင် «ဖုန်း Login» နားက [DropChoice](https://webc.site/zh/ui/DropChoice) ဖြင့် ပြောင်းသည်။ Title မပြောင်း၊ arrow က current method ကို ဖော်ပြသည်။ Phone number ကို ထားရှိ၊ password နှင့် verification code ကို clear လုပ်သည်။
- ထပ်ပြင်ဆင်လျှင် ချန်နယ်တစ်ခုလုံးကို replace လုပ်သည်။ `offEmail()`၊ `offSms()` သို့မဟုတ် `offProvider()` ကို call လုပ်ခြင်းဖြင့် callback group တစ်ခုစီကို deregister လုပ်နိုင်သည်။

## ဖုန်း Area Code

Phone password login၊ SMS login၊ registration နှင့် password reset တို့သည် [InputPhone](https://webc.site/zh/ui/InputPhone) ကို ပေါင်းသုံးသည်။ Area code၊ region name သို့မဟုတ် ၂ letter region code ဖြင့် filter လုပ်နိုင်ပြီး၊ phone number field တွင် full number ကို paste လုပ်နိုင်သည်။ Login method သို့မဟုတ် UI language ပြောင်းလျှင် ထည့်သွင်းထားသော number နှင့် area code ကို ထာဟာသည်။

Auth သည် `setName('auth')` ကို call လုပ်ပြီး၊ နောက်ဆုံးထည့်သွင်းသော phone number၊ area code နှင့် region ကို local device localStorage `webc:phone:auth` တွင် save လုပ်သည်။ Same-origin tab တွင် sync လုပ်ပြီး၊ password နှင့် verification code ကို မသိမ်းသည်။ Specific account ကို ထပ် login လုပ်လျှင် ထို account ကို ဦးစားပေး ပြန်ဖြည့်သည်။ Record မရှိလျှင် current UI language အလိုက် default area code ကို estimate လုပ်သည်။ Phone number ကို clear လုပ်ပြီးလည်း area code ကို ထာသည်။ Shared device တွင် အခြားသူများသည် မှတ်သားထားသော number ကို ပြင်သိနိုင်သည်။

Phone callback အားလုံးသည် + နှင့် area code ပါသော string ကို လက်ခံသည်။ ဥပမာ +86 ကို ရွေးပြီး `13800000000` ကို ဖြည့်လျှင်၊ send လုပ်စဉ် `sendSms(SMS, '+8613800000000', signal)` ကို call၊ verify လုပ်စဉ် `loginSms('+8613800000000', '123456')` ကို call လုပ်သည်။ Account list ကိုလည်း ထို format ဖြင့် ပြန်ဖြည့်သည်။ Area code ပြောင်းလျှင် verification code ကို clear လုပ်ပြီး၊ မူလ number သို့ ပြန်သွားလျှင် မူလ resend countdown ကို ဆက်လုပ်နိုင်သည်။

## Registration နှင့် Password Reset

Email နှင့် phone တို့သည် အောက်ပါ callback format ကို ပေါင်းသုံးသည်။ `account` သည် current channel ရဲ့ email သို့မဟုတ် phone number ဖြစ်ပြီး၊ `code` သည် leading zero မဖျက်ဘဲ ထားသော verification code string ဖြစ်သည်။ Verification မအောင်မြင်လျှင် `REJECTED` ကို ပြန်ပို့၊ request exception ဖြစ်လျှင် error ကို throw လုပ်သည်။

- `send(kind, account, signal)` အောင်မြင်လျှင် next send သုံးနိုင်မည့် အချိန် (seconds) ကို ပြန်ပို့သည်။ Demo သည် default နှင့် `60` ကို ပြန်ပို့ပြီး၊ production connect လုပ်စဉ် server ပြန်ပို့သော seconds ကို အတည်ပြုသည်။ `kind` သည် SMS login `SMS`（4）、registration `SIGNUP`（2）သို့မဟုတ် password reset `RESET`（3）ဖြစ်သည်။ [InputCode](https://webc.site/zh/ui/InputCode) သည် purpose၊ channel နှင့် account အလိုက် countdown သီးခြားစီ ချိန်တွက်ပြီး၊ sending အတွင်းနှင့် countdown အတွင်း send button ကို disable လုပ်သည်။
- `reset(account, newPassword, code)` အောင်မြင်လျှင် `ACCEPTED` ကို ပြန်ပို့သည်။ ထို channel တွင် verification code send နှင့် password login တို့ကို တစ်ပြိုင်နက် configure လုပ်ရသည်။ အောင်မြင်လျှင် ထို channel ရဲ့ password login page သို့ ပြန်သွားသည်။
- `signup(account, name, password, code)` ဖြင့် register ပြီး login လုပ်သည်၊ အောင်မြင်လျှင် `[uid, name]` ကို ပြန်ပို့သည်။ ထို channel တွင် verification code send ကို configure လုပ်ရသည်။ Login မှ `NOT_REGISTERED` ပြန်ပို့လျှင် registration process သို့ ဝင်နိုင်သည်။ Registration ကိုသာ enable လုပ်လျှင် `setEmail(loginEmail, send, undefined, signup)` ကို call လုပ်နိုင်သည်။
- Registration သို့မဟုတ် password reset ကို နှိပ်လျှင်၊ current operation အတွက် channel ဘယ်အချို့ usable ဖြစ်သည်ဟူတစ်ခါတည်း entry point ကို ချိတ်ဆက်သည်။ နှစ်ခုစလုံး support လျှင် phone number သို့မဟုတ် email ကို ဦးစားပေးရွေးပြီး၊ တစ်ခုသာ လျှင် တိုက်ရိုက်ဖြည့်၊ usable channel မရှိလျှင် entry point ကို hide လုပ်သည်။ Selection page သို့ ပြန်သွားလျှင် email နှင့် phone number ကို သီးသန့် ထာသည်။ Password field ကို [InputPassword](https://webc.site/zh/ui/InputPassword) ဖြင့် ပြန်သုံးသည်။
- `agreementUrl` ပေးလျှင် registration button အောက်တွင် 《User Agreement》 ကို ပြသည်။ နှိပ်လျှင် [BoxMd](https://webc.site/zh/ui/BoxMd) ဖြင့် document ကို ဖွင့်ပြီး၊ address တွင် `$LANG` ကို current language ဖြင့် replace လုပ်သည်။ Agreement ကို ပိတ်ပြီးလည်း မူလ form နှင့် verification code countdown ကို ထာသည်။ Address မပေးလျှင် ထဲအစလုံးကို hide လုပ်သည်။

## တတိယပါတီ Login

`setProvider(authorize, provider_li)` ဖြင့် list order အလိုက် platforms ကို ပြသည်။ Authorization callback သည် `authorize(type_id, uid)` ဖြစ်သည်။

- Platform button ကို နှိပ်လျှင် `uid` သည် `0` ဖြစ်သည်။ Logged-out account မှ ထပ် authorize လုပ်လျှင် ထို row ရဲ့ numeric user ID ကို pass လုပ်ပြီး၊ တစ် platform တွင် account များစွာကို ခွဲခြားနိုင်သည်။
- Authorization အောင်မြင်လျှင် `[uid, name]` ကို ပြန်ပို့သည်။ ဥပမာ user «လင်ရှား» က WeChat ဖြင့် login လုပ်ပြီးလျှင်၊ main row တွင် «လင်ရှား» ပြပြီး၊ secondary row တွင် «WeChat» ပြသည်။
- User က authorization ကို cancel လျှင် တိုက်ရိုက် `return` သို့မဟုတ် `null` ပြန်ပို့သည်။ Modal သည် မူလ page၊ ထည့်ထားသော content နှင့် မူလ prompt ကို ထာပြီး၊ ထပ်ကြိုးစားနိုင်သည်။ `NOT_REGISTERED` ကို ရှင်းရှင်းလင်းလင်း ပြန်ပို့မှသာ configure ထားသလို registration process သို့ ဝင်သည်။
- Platform type ID သည် server account record တွင် `method` နှင့် ကိုက်ညီပြီး၊ ထပ်တူမတူသော နှင့် `1` မှ `5` ကို ရှောင်သည့် positive integer ကို သုံးသည်။

```js
const offProvider = setProvider(authorize, [
  ['Company Account', 'CompanyLogin', 21],
  ['Partner', 'PartnerLogin', 22]
])
```

ချဉ်းကပ်မှုတစ်ခုစီသည် `[display name, CSS class, type ID]` ဖြစ်သည်။ Icon ကို SVG background image ဖြင့် သုံးသည်။ တူညီသော class name ကို [DropBar](https://webc.site/zh/ui/DropBar) inline button နှင့် [DropGrid](https://webc.site/zh/ui/DropGrid) popup panel နှစ်ခုစလုံးတွင် သုံးသည်။

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/provider_li.js` တွင် ပလက်ဖော် ၉ ခုအတွက် နမူနာ စာရင်းကို ထောက်ပံ့ပေးပြီး ကိုက်ညီသော style တွေကို import လုပ်ထားပါသည်။ လုပ်ငန်းလိုအပ်ချက်အရ type ID များကို ရွေးချယ်၊ စီမံ၊ ပြင်ဆင်နိုင်ပါသည်။ လုံးဝ ကိုယ်တိုင်သတ်မှတ်လိုပါက `setProvider` ကို import လုပ်ပြီး ကိုယ်ပိုင် style ကိုပေးစွဲလျက်ဖြည်းဆဲလည်းရပါသည်။

## Session နှင့် Sync

- `onAuth(renderUser, showError?)` ကို ပထမဆုံး စာရင်းသွင်းသည့်အခါ အကောင့်ကို ရှာဖွေပြီး၊ ထို့နောက် လက်ရှိ User ID နှင့် စာရင်းကို `renderUser(uid, rows)` သို့ ပေးပို့သည်။ လက်ရှိ အကောင့် မရှိပါက ID သည် `0` ဖြစ်သည်။ ရှာဖွေမှု မအောင်မြင်ပါက `showError(error)` ကိုသာ ခေါ်ဆိုသည်။ Callback နှစ်ခုလုံးအတွက် ပြန်လည် ပေးလိုက်စရာ မလို။
- `setBroadcast('app:auth')` ဖြင့် တူသော origin တွင် tab များအကြား sync ကို ဖွင့်သည်။ Channel သည် refresh notification များကိုသာ ပေးပို့ပြီး၊ စာမျက်နှာ တိုင်းသည် အကောင့်ကို ကိုယ်ပင် ရှာဖွေသည်။ App တွင် အခြားနေရာမှ session ပြင်ဆင်ပြီးနောက် `await authRefresh()` ကို ခေါ်ပါ။ ၎င်းသည် ယခု refresh ပြီးစီးရန် စောင့်ပြီး၊ စာရင်းကို `onAuth` ဖြင့် ပေးပို့သည်။
- `init`၊ `onAuth` နှင့် `setXxx` တိုင်းသည် အလွတ်လပ်သော cleanup function များကို ပြန်ပေးသည်။ စာမျက်နှာမှ ထွက်သွားသည့်အခါ `offWatch()` ကို ခေါ်ပြီး စာရင်းသွင်းမှုကို ဖျက်သည်။ App ပြောင်းလဲသည့်အခါ `offAccounts()`၊ `offEmail()` စသည်ဖြင့် ခေါ်ပြီး setting များကို ခြင်းလွှတ်ပါ။
- အချင်းချင်း ခွဲထားသော login instance လိုအပ်ပါက named export `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')` ကို အသုံးပြုပါ။ `methods(channel)` သည် ထို channel ၏ callback array ကို ပြန်ပေးပြီး၊ `providerLi()` သည် `[authorization function, platform list]` ကို ပြန်ပေးကာ၊ `renderAvatar` သည် အကောင့် avatar ကို ဖြစ်ပေါ်စေပြီး၊ `phone_name` သည် mobile number draft ၏ အမည် ဖြစ်သည်။ အလွတ်လပ်သော instance ၏ `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` ကို ပြန်ပေးသည်။ Module ၏ default export သည် `setEmail`၊ `setSms`၊ `setProvider` နှင့် app-level instance ကို နှစ်ဦးနှစ်ဖက် အမျှတူ အသုံးပြုသည်။

## Pop-up နှင့် Embedded

`authOpen(dom?)` သည် [Box](https://webc.site/zh/ui/Box) နှင့် ချိတ်ဆက်ပြီး၊ default အနေဖြင့် စာမျက်နှာ root node သို့ mount လုပ်သည်။ Login သို့မဟုတ် switch အောင်မြင်ပါက `[uid, name]` ကို ပြန်ပေးပြီး၊ ချုပ်၊ cancel သို့မဟုတ် init မဟုတ်သေးပါက `false` ကို ပြန်ပေးသည်။ ချုပ်ပြီးနောက် focus ပြန်လည် ရရှိသည်။ စာမျက်နှာ unmount ချိန်တွင် pop-up ကို manual ဖြင့် ချုပ်ရန် လိုအပ်ပါက `const [result, close] = authDialog(dom)` ကို ခေါ်ပြီး၊ `await result` ဖြင့် တူညီသော ရလဒ်ကို ရယူနိုင်သည်။

Embedded အသုံးပြုသည့်အခါ default export `Auth` ကို အသုံးပြုပါ။ `const unmount = Auth(dom, onDone)` ကို ခေါ်ပြီး mount လုပ်ကာ၊ အောင်မြင်ပါက optional callback `onDone([uid, name])` ကို လုပ်ဆောင်သည်။ စာမျက်နှာမှ ထွက်သွားသည့်အခါ `unmount()` ကို ခေါ်ပါ။

## Demo အကောင့်နှင့် Password

Demo သည် မှန်ကန်သော service များနှင့် မချိတ်ဆက်ပါ၊ မှန်ကန်သော password မရိုက်ပါနှင့်。「Demo Reset」ကို နှိပ်ပြီး မူလ အကောင့်များ ပြန်လည် ရရှိပါ။

- Mira · `mira@example.com` · Password `demo` · လက်ရှိ အကောင့်
- Kai · `kai@example.com` · Password `demo` · Log-in ပြီးပြီး၊ နှိပ်ခြင်းဖြင့် ချက်ချင်း ပြောင်းလဲနိုင်သည်
- Alex · `demo@example.com` · Password `demo` · Log-out ပြီးပြီး၊ နှိပ်ခြင်းဖြင့် ပြန်လည် log-in လုပ်နိုင်သည်
- Email login စာမျက်နှာတွင် `new@example.com` နှင့် demo password မည်သို့မဆို ရိုက်ပြီး submit လုပ်ပါ၊ ထို့နောက်「Email ဖြင့် Register」ကို ရွေးပါ၊ email သည် ပြည့်ပြီးဖြစ်ပြီး nickname နှင့် password ကို ကိုယ်ပင် ဆုံးဖြတ်နိုင်သည်။ Mobile login အတွက် +86 ကို ရွေးပြီး `13800000000` ကို ရိုက်ပါ၊ password သည် `demo` ဖြစ်ပြီး SMS login သို့ ပြောင်းလဲနိုင်သည်။ Register၊ password reset နှင့် SMS login ၏ demo verification code များသည် `123456` ဖြစ်သည်။ ပေးပို့နေချိန်တွင် Load animation ကိုသာ ပြသပြီး၊ ပေးပို့နေချိန်နှင့် ၆၀ စက္ကန့် resend countdown အတွင်း send button ကို disable လုပ်ထားသည်။ ပေးပို့မှု အောင်မြင်ပြီးနောက် button အတွင်း「Verification code ပေးပို့ပြီး」နှင့် ကျန်ရှိသော စက္ကန့်များကို ပြသပြီး၊ input field တွင် ဆက်လက် ဖြည့်သွင်းနိုင်သည်။
- တတိယပါတီအကောင့်ဖြင့် လော့ဂ်အင်ဝင်ရောက်ခြင်းအတွက် Google၊ Apple၊ GitHub၊ Microsoft၊ WeChat၊ Telegram၊ Discord၊ GitLab နှင့် Facebook တို့ကို ပံ့ပိုးပေးထားသည်။ နောက်ထပ်လော့ဂ်အင်နည်းလမ်းများကို စမ်းသုံးရန် အောက်သို့ချလှည့်မြှားကို နှိပ်ပါ။ WeChat သရုပ်ပြအသုံးပြုသူမှာ 「လင်ရှာ」 ဖြစ်သည်။ ဘာသာစကားပြောင်းလဲခြင်းသည် ပလက်ဖောင်း၏ ပြသအမည်ကိုသာ ပြောင်းလဲစေသည်။ ခွင့်ပြုချက်အားလုံးသည် ဒေသတွင်းသရုပ်ပြမှုသာဖြစ်သည်။

## Tab အစုံ Sync

တူသော browser တစ်ခုတွင် demo စာမျက်နှာ နှစ်ခုကို ဖွင့်ပြီး၊ အကောင့်စာရင်းကို တစ်ခုချင်း ဖွင့်ပါ။ ပထမ စာမျက်နှာတွင် Kai သို့ ပြောင်းပါ၊ ဒုတိယ စာမျက်နှာ၏ လက်ရှိ အကောင့်သည် sync ဖြင့် အပေါ်ဆုံး သို့ ရောက်သွားမည်။ Log-out သို့မဟုတ် အကောင့် မှားမျှားခြင်းကိုလည်း စမ်းသပ်ကြည့်ပါ။ မှတ်ပုံတင်နေသော login၊ register form များသည် input များကို ထိန်းသိမ်းထားမည်။

Demo သည် တူသော origin local storage ကို backend simulation အဖြစ် အသုံးပြုပြီး၊ အကောင့်စာရင်းသည် numeric ID၊ login status နှင့် login method များကိုသာ နှစ်ဦးနှစ်ဖက် မျှဝေသည်။ Mobile number သည် `webc:phone:auth-demo` ကို သီးခြား အသုံးပြုပြီး、「Demo Reset」ကို နှိပ်ခြင်းဖြင့် မှာ့တက်နိုင်သည်။ Nickname နှင့် password သည် လက်ရှိ စာမျက်နှာ၏ memory တွင်သာ သိမ်းထားပြီး၊ အခြား စာမျက်နှာများတွင် ကိုယ်ပင် ဖန်တီးထားသော အကောင့်ကို「Demo User」အဖြစ် ပြသမည်။ Official integration တွင် `setBroadcast` ကို သုံးပြီး broadcast channel ကို configure လုပ်ပါ။

## Login နှင့် အကောင့် စီမံခန့်ခွဲမှု

- လက်ရှိ အကောင့်သည် အမြဲတမ်း ပထမဆုံး တွင် ရှိနေမည်။ အကောင့် row သို့မဟုတ် ညာဘက်သို့ ရှိသော arrow ကို နှိပ်ခြင်းဖြင့် ထိုအကောင့်သို့ ဝင်ရောက်နိုင်သည်။ Log-out ပြီးသော အကောင့်ကို နှိပ်ခြင်းဖြင့် ပြန်လည် log-in လုပ်နိုင်သည်။
- Desktop တွင် hover သို့ keyboard ဖြင့် focus လုပ်ထားသော အကောင့် row တွင် avatar မူလနေရာတွင် action button များ ပြသမည်။ Touchscreen device တွင် action button များသည် အမြဲတမ်း မြင်နိုင်သည်။ အကောင့်၏ ညာဘက်ရှိ dropdown triangle ကို နှိပ်ပြီး「Log out」ကို ရွေးခြင်းဖြင့် ထိုအကောင့်မှ ထွက်နိုင်သည်။ Trash icon ကို နှိပ်ခြင်းဖြင့် log-out ပြီးသော အကောင့်၏ display record ကို ဖျက်နိုင်သည်။
- စာရင်း၏ နိမ့်ဘက် ညာဘက်ရှိ「အားလုံး Log out」သည် ဤ device တွင်ရှိသော အကောင့်များအားလုံးမှ log-out လုပ်ပြီး record များကို ထိန်းသိမ်းမည်။ အားလုံး log-out ပြီးနောက်、「Add Account」ကိုသာ ပြသမည်။
- အကောင့်များ များပြားပါက စာရင်းသည် viewport height ၏ ၄၀% မျှအထိသာ ယူယူမည်၊ scroll wheel၊ touch သို့မဟုတ် scrollbar ကို သိမ်းဆွခြင်းဖြင့် အသုံးပြုနိုင်သည်။
- ဘယ်ဘက်ရှိ「Add Account」ကို နှိပ်ခြင်းဖြင့် login form သို့ ဝင်ရောက်ပြီး၊ အပေါ်ဘက် ဘယ်ဘက်ရှိ back arrow ကို နှိပ်ခြင်းဖြင့် အကောင့်စာရင်းသို့ ပြန်သွားမည်။ Register သို့မဟုတ် reset အတွက် နည်းလမ်း နှစ်ခု ရှိပါက form ၏ back arrow သည် ပထမဆုံး selection page သို့ ပြန်ပြီး၊ မူလ login method သို့ ပြန်သွားမည်။ SMS login မှ register သို့ ပြောင်းပြီး ပြန်သွားပါက mobile number ကို ထိန်းသိမ်းပြီး verification code ကို မှာ့တက်မည်။
- Third-party login button များကို available width အရ တစ်ရိုးတည်းတွင် စီရမည်။ Space မလုံလောက်ပါက「Login Methods ပိုများ」ကို နှိပ်ပြီး icon panel ကို ဖွင့်ပါ၊ arrow keys ဖြင့် platform ကို ရွေးပြီး Enter နှိပ်ခြင်းဖြင့် log-in လုပ်နိုင်သည်။
- အီးမေးလ်ဖြင့်ဝင်ရောက်ခြင်းနှင့် ဖုန်းဖြင့်ဝင်ရောက်ခြင်းကြား ပြောင်းလဲနိုင်ပါသည်။ ပြောင်းလဲသည့်အခါ အီးမေးလ်လိပ်စာနှင့် ဖုန်းနံပါတ်ကို မှိန်းမော့ထားပြီး ပတ်စ်ဝေါ့ဒ်နှင့် အတည်ပြုကုဒ်ကို ရှင်းလင်းပါသည်။ ပတ်စ်ဝေါ့ဒ် ပြန်လည်အသစ်ပြင်လဲခြင်းအောင်မြင်ပါက သက်ဆိုင်ရာ ချန်နယ်၏ ပတ်စ်ဝေါ့ဒ်ဖြင့်ဝင်ရောက်ခြင်းသို့ ပြန်လည်သွားပါသည်။
