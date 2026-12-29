# የማስገቢያ ሁኔታና የፕላግኢን ምዝገባ

`user` ንድፈ-ሀሳብ የላቸው፣ መልክ የላቸው፣ ሙሉ በሙሉ ስክሪፕት መሠረተ-ፍላጎት ሲሆን፣ ለ [Auth](../Auth/) እና ለእያንዳንዱ ዝግጁ የሆነ የማስገቢያ ክፍል ([AuthMail](../AuthMail/)፣ [AuthSms](../AuthSms/)፣ [AuthOauth](../AuthOauth/)፣ [AuthAccount](../AuthAccount/)) የሐገረ-ሰደድ ሁኔታን፣ በተለያዩ ታቦች ውስጥ ማሳወቅ እና የፕሮቶኮል ቋሚዎችን ለማካፈል ያገለግላል።

## ሙጫ ሁኔታና የሲሽን መገጃ

- `USER_ID`፡ የታገባ ወገን ID፤ ካልተገባ `0`
- `USER`፡ የታገባ የተጠቃሚ ሥርዓት `[uid, name, state, via, account?, avatar?]`፤ ካልተገባ `null`
- `USER_LI`፡ በአግርፋት ላይ ያለው የሐገረ-ሰደዶች ማዕረግ ትንቀሳ
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`፡ የሐገረ-ሰደድ ባክ-ኢንድ መገጃ ማገጣጠም
- `onAuth(renderUser, showError?)`፡ የሐገረ-ሰደድ ለውጦችን ለመከታተል፤ የመጀመሪያው ሲገባ ወዲያውኝ ፍለጋ ያነሳል እና ቅጽሉን ይልጥፍ
- `authRefresh()`፡ የአሁን የሐገረ-ሰደድ ትንቀሳ ማደስ፣ የተመሳሳይ ምንጭ ታቦችን ማሳወቅ
- `setBroadcast(name)`፡ `BroadcastChannel` በተለያዩ ታቦች ውስጥ የላሄት ማሳወቅ ማብቀድ ወይም ማጥፋት
- `use(...plugin_li)`፡ በፕላግኢን ID መሠረት ፕላግኢን ማስጀመር ወይም መተካት፣ የቦታውን ምዝገባ ብቻ የሚጠፋ ንጽህና ፈንክሽን መመለስ
- `pluginLi()` / `onPlugin(fn)`፡ የታመሰከሩ ፕላግኢኖች ማዕረግ ማንበብ ወይም ለመከታተል ማግኘት
- `sessionNew(onState?)`፡ ሙሉ በሙሉ የተለየ ሲሽንና የፕላግኢን ምዝገባ ምሳሌ ማፍጠር፣ ለማሳያ እና ለብዙ-ምሳሌ ኩነታት

## የፕሮቶኮል ቋሚዎች

ሁሉም የሁኔታ ኮዶች፣ የሞድ ቁጥሮች እና የመደብል መደረካት ቋሚዎች ከ `./ui/user/_.js` ብቻ ይመጣሉ፤ ሙሉ በሙሉ መደብል ተብል (ቴፕል) ግንኙነት ይጠቀማሉ፣ ኦብጄክት መገጃ የለም፡

- ውጤቶችና ሁኔታዎች፡ `NOT_REGISTERED` (-1)፣ `REJECTED` (0)፣ `ACCEPTED` (1)፣ `EXITED` (0)፣ `SIGNIN` (1)፣ `CURRENT` (2)
- የሞድና የፕላግኢን ቁጥሮች፡ `EMAIL` (1)፣ `SIGNUP` (2)፣ `RESET` (3)፣ `SMS` (4)፣ `PHONE` (5)፣ `PROVIDER` (6)፣ `MANAGE` (7)፣ `ACCOUNT` (8)
- የፕላግኢን ዓይነቶች፡ `PLUG_CHANNEL` (1)፣ `PLUG_OAUTH` (2)፣ `PLUG_ACCOUNT` (3)
- የሐገረ-ሰደድ ሥርዓት መደረካቶች፡ `U_ID`፣ `U_NAME`፣ `U_STATE`፣ `U_VIA`፣ `U_ACCOUNT`፣ `U_AVATAR`
