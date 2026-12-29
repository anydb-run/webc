# የስልክና የSMS መግቢያ ፕላጊን

ለ [Auth](../Auth/) የተነጻ የስልክ ቻናል ፕላጊን፣ በፍላጎት የSMS መግቢያን፣ የስልክ ቃል ምልክት መግቢያን፣ የማረጋገጫ ኮድ ማስገባትን፣ የቃል ምልክት ማስተካከልን እና የመመዝገቢያ መልስን ያስገባል።

## አጠቃቀም

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- ፓራሜተሮች በቦታ ይላካሉ፦ `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`።
- የስልክ ቃል ምልክት መግቢያና የSMS መግቢያ በአንድ ጊዜ ሲነቃ፣ የላይኛው ታብ [DropChoice](../DropChoice/)ን በፍላጎት በዳይናሚክ ሁኔታ ይጫግማል፣ የታችኛ ዘዴዎችን ለመቀየር ያብታል።
- ከእነዚህ ዘዴዎች አንዱን ብቻ ሲነቁ፣ `DropChoice` አይጫገምም።
- [InputPhone](../InputPhone/) የስልክ ቅጽ ሲከፈት ብቻ በዳይናሚክ `import` በፍላጎት ይጫገማል።
