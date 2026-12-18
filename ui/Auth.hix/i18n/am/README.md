# RPC መግቢያ ሲያስፈልግ የመግቢያ መስኮቱን በራሱ ይክፈታል

በመሥራት `webc add Auth.hix` [Auth](https://webc.site/zh/ui/Auth)ንና የRPC አዳፕተርን ይጫኑ። በመላው ድረ-ገጽ ላይ [api ላይ init(url)](https://webc.site/zh/ui/api) ከተጠራ፣ የአካውንት አስተዳደርን መጀመርና የመግቢያ ዘዴን መምረጥ ብቻ ያበቃል፤ የመስኮት ግንኙነትን ደጋግሞ ማገናኘት አያስፈልግም።

## በተናጠል ማገናኘት

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## የአካውንት ኢንተርፌስ የሚመልሰው ውጤት

አዳፕተሩ በቀጥታ [የ Auth የአካውንት ኢንተርፌስ](https://webc.site/zh/ui/Auth)ን ይጠቀማል። ከተፈጠረው RPC ጋር ሲገናኙ፣ ለእያንዳንዱ ፈንክሽን ከተሳካ በኋላ ያገኛቸው ውጤቶች ከዚህ በታች ቀርበዋል።

- `accountLi()` `[uid, name, state, method, account?, avatar?]`ን የሚያጠጋ ሰንዘሪት ይመልሳል፤ ባዶ ዝርዝር ሲሆን `[]` ይመልሳል። የሦስተኛ ወገን አካውንት `method` የፕላትፎርሙን ID ነው፤ የፕላትፎርሙ ስም ደግሞ በፊትኛው ክፍል ይተረጎማል። ምርጫዊው `avatar` የፕሮፋይል ምስል አድራሻ ነው።
- `loginEmail(email, password)` እና `switchAccount(uid)` `[uid, name]` ይመልሳሉ። የስልክ ቃል፣ የSMS እና የሦስተኛ ወገን መግቢያም ይህንኑ ቅርጽ ይጠቀማሉ።
- `signout(uid)`፣ `signoutAll()` እና `forget(uid)` `ACCEPTED`（1）ይመልሳሉ። እርምጃው ከተከለከተ `REJECTED`（0）ይመልሳል፤ መግቢያ ጊዜ አካውንቱ ካልተመዘገበ ደግሞ `NOT_REGISTERED`（-1）ይመልሳል። ጥያቄ ላይ ቅስተቃሽ ከተፈጠረ በቀጥታ ይለቀቃል።

## የመግቢያ ፑፕ-አፕ እና መጀመሪያው ጥያቄ

- `authHix()` `authDialog`ን ወደ RPC ያያያዛል። የራስ-ተዘጋጅ ፖፐ-አፕ ሲፈጥሩ `init(dialog)`ን ይጠራሉ፤ ሁለቱም ዘዴዎች የመሰረዝ ፋንክሽን ይመልሳሉ።
- `dialog()` `[result, close]`ን ይመልሳል። መግቢያው ሲሳካ `await result` `[uid, name]`ን ይሰጣል፤ መስኮቱ ሲዘጋ ደግሞ `false`ን ይሰጣል። `close()` ገጽታውን ብቻ ይዘጋል፤ ከተላላቀው መግቢያ ግን ይቀጥላል።
- `NeedSignin` ሲደረስ፣ የተመሳሳይ ጊዜ ጥያቄዎች አንድ ፖፐ-አፕ በጋራ ይጠቀማሉ። እያንዳንዱ ጥያቄ ግን በመጀመሪያው ሁኔታ ይወዳል፤ መግቢያው ከተሳካ በኋላ በንግድ ሥራው ዳግም ለመሞከር ወይም አለመሞከር ይወሰናል። የአካውንት አስተዳደር ካልተጀመረ ፖፐ-አፕ አይታይም።
- ማረፊያ ሲቀያየር `offDialog()`ን በመጠቀም ፖፐ-አፑን ይዘጋሉና ግንኙነቱን ይሰረዛሉ፤ ከዚያም `offEmail()`፣ `offAccounts()` እና `offRpc()`ን በመጠቀም ሌሎቹን አወቃቀሮች ይለቃሉ።
