# የሚተካ የግባና መለያ ሽፋን

`Auth` ለግባ፣ መመዝገብ፣ የፓስውድ ቅጣት መጋቢያ እና የተገባሳ የሂደት አወሃሃድ ኃላፊ ሲሆን፣ በራሱ ውስጥ ምንም ልዩ መስመር፣ የሶስተኛ ወገን መድረክ ወይም የመለያ ዝርዝር ዕምላት አያካትትም። የሁኔታ አስተዳደር፣ ብሮዳካስት እና የፕሮቶኮል ቋሚዎች በንጹህ ስክፕት ሞዱል [user](../user/) ውስጥ ይገኛሉ፤ ልዩ አቅሞች በ `use(...)` እንደ ፍላጎት ይመዘገባሉ፦

- [AuthAccount](../AuthAccount/)፡ የብዙ መለያ ዝርዝር፣ መቀየር፣ መውጣት እና መወገድ
- [AuthMail](../AuthMail/)፡ የኢሜይል ፓስውድ ግባ፣ መመዝገብ እና ፓስውድ ቅጣት
- [AuthSms](../AuthSms/)፡ የስልክ ፓስውድ ግባ፣ የአፍታ ዋቅ ማረጋገጫ ግባ፣ መመዝገብ እና ፓስውድ ቅጣት
- [AuthOauth](../AuthOauth/)፡ የሶስተኛ ወገን መለያ ልዑል ግባ

መመዝገብ ሳለ ወይም ተለያቹ ቅጥያጥ ሳይከፈት፣ `InputPhone`፣ `DropBar`፣ `DropChoice`፣ `ManageList`፣ `Pop`፣ `Scroll`፣ `Avatar`፣ `TabLine`፣ `InputCode` እና `BoxMd` አይጫኑም፤ በመጫን ሂደት ውስጥ በአንድነት [Load](../Load/) ይታያል.

## መሰረታዊ መጠቀም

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

- አንድ ግባ መንገድ ብቻ (ለምሳሌ `AuthMail` ብቻ) ሲመዘገብ፣ ከፍታ ላይ `TabLine` መቀያየሪያ ቅርጫት አይታይም.
- ለመመዝገብ ወይም ፓስውድ ቅጣት አንድ ብቻ ጣብያዊ መስመር ሲኖር፣ በመጫን ጊዜ ቀጥታ ወደ ተለያዩ ቅጽ ይገባል፣ የመስመር ምርጫ ገጽ ይሳጣል፤ ክፍልሽ የሚያገኙ መስመሮች ሲኖሩ ተለዋዋጭ ምርጫ ገጽ ይታያል፤ ጣብያዊ መስመር ከሌለ የግባ መሳቢ ይጠፋል.
- `AuthAccount` ካልተመዘገበ፣ ሲከፈት ቀጥታ ወደ የግባ ቅጽ ይገባል፣ ወደ መለያ ዝርዝር መመለሻ ገጽ አይታይም.
- የተናጠለ ገጽ `authBind()` ይጠቀማል፣ ውጤት `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]` ይመልሳል.

## ማሳያ እና አቅም መቀያየሪያ

የማሳያ ገጽ «የመለያ አስተዳደር» «ኢሜይል» «የስልክ ፓስውድ» «አፍታ» «የሶስተኛ ወገን ግባ» የሚሉ አምስት መቀያየሪያዎች ይሰጣል፣ በአፍታ `use(...)` በመጠቀም የተመዘገቡ ፕላጂኖችን በመቀየር የምረቃ ቅርጫት፣ የመመዝገቢያ/የፓስውድ ቅጣት መስመር ምርጫ ገጽ እና የመለያ ዝርዝር ለውጦችን ለማረጋገጥ ያገለግላል.
