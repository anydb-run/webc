# የማህግን ቆይታ ቁልፍ-እሴት አንባቢ/ጽሑፍ

የዳሳሽ `localStorage` የጽሑፍ አንባቢ/ጽሑፍ በደህና ያጠቃልለዋል፣ ለSSR ወይም የማከማቻ ፈቃድ የሌለበት አካባቢ ይስማማል።

## የአጠቃቀም ምሳሌ

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## የሚወጡ ኢንተርፌሶች

- `storeRead(key)`፦ የጽሑፍ ቁልፍ-እሴትን ያንብባል፣ የማከማቻ አካባቢ ከሌለ ወይም እሴቱ ባዶ ከሆነ ባዶ ጽሑፍ ይመልሳል
- `storeWrite(key, val)`፦ የጽሑፍ ቁልፍ-እሴትን ይጽፋል፣ `key` ባዶ ከሆነ ወይም አካባቢው ካልደገፈ በዝምታ ይተዋል
