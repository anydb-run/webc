# የብዙ መለያዎች አስተዳደር ፕላጊን

ለ [Auth](../Auth/) የተዘጋጀ፣ የመለያ ዝርዝርና ለመቀየር የሚያገለግል ገለልተኛ ፕላጊን፤ ምዝገባ ሳይኖር [ManageList](../ManageList/)፣ [Avatar](../Avatar/)፣ [Pop](../Pop/) እና [Scroll](../Scroll/) አይጫኑም።

## አጠቃቀም

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- አማራጭ ፓራሜትሩ `renderAvatar(dom, avatar)` የአቫታር ማቅረቢያን ይስተካክላል፤ ሳይጠቀሙት በመደበኛነት [Avatar](../Avatar/) ይጠቀማል።
- በዝርዝሩ ውስጥ ከወጡ መለያዎች እንደገና ለመግባት የሚደረገው እርምጃ በአሁኑ ጊዜ የተመዘገቡትን ቻናሎችና የሦስተኛ ወገን ፕላጊኖች በመሠረት በዳይናሚክ ይወሰናል።
- ይህ ፕላጊን ሳይመዘገብ፣ `Auth` በቀጥታ ወደ መግቢያ ቅጹ ይገባል፤ የመለያዎች ዝርዝርና ወደ ዝርዝሩ የመመለሻ ማጠቃለያ አይታይም።
