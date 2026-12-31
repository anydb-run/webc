# የኢሜይል ማስገባትና መመዝገቢያ ማሟያ

ለ [Auth](../Auth/) የተዘጋጀ፣ በፍላጎት የኢሜይል ቃለ መለስ ማስገባት፣ የማረጋገጫ ኮድ ልኬት፣ የቃለ መለስ ማስተካከያ እና የመመዝገቢያ ማሳሰቢያን የሚያስገባ ተነጠሎ የኢሜይል መንገድ ማሟያ።

## አጠቃቀም

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- መለኪያዎቹ በቦታቸው ይላካሉ፦ `(login, send?, reset?, signup?)`።
- `send` ወይም `signup` ሲዘለል የመመዝገቢያ መግቢያው ይደበቃል፤ `login`፣ `send` ወይም `reset` ሲዘለል ደግሞ የቃለ መለስ ማስተካከያ መግቢያው ይደበቃል።
- የኢሜይል ማስገቢያ ሳጥን ክፍል [Input](../Input/) የኢሜይል ቅጹን ሲከፍት ብቻ በዳይናሚክ `import` በፍላጎት ይጫነዋል።
- `off()`ን በመጠቀም ይህን ማሟያ በማንኛውም ጊዜ ማስወገድ ይቻላል፤ የAuth ገጽም የመሪው አሞሌ እና የመመዝገቢያ/ማስተካከያ መግቢያዎችን በቅጽበት ያዘምናል።
