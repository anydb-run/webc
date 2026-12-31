# የሦስተኛ ወገን ማጽደቂያ ማስገቢያ ፕላጊን

ለ [Auth](../Auth/) የተለየ የሦስተኛ ወገን መለያ ማስገቢያ ፕላጊን ነው፤ በፍላጎት የማጽደቂያ ማመላለሻዎችንና የፕላትፎም ዝርዝርን ያስገባል፣ የማስገቢያ ቅርጸ ቁልፉን ሲከፍትም [DropBar](../DropBar/)ን በዳይናሚክ ያጫውታል።

## አጠቃቀም

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- መለኪያዎቹን በቦታቸው ያስገቡ፦ `(authorize, provider_li)`።
- እያንዳንዱ አባል በዚህ ቅርጽ ነው፦ `[የሚታየው ስም, የCSS ስም, የፕላትፎም ቁጥራዊ መለያ]`፤ መለያው ከ `1` እስከ `8` ያለውን ቁጥር መሸሽ አለበት።
- `provider_li.js` ውስጥ ዘጠኝ በተለምዶ የሚጠቀሙ ፕላትፎሞችና የእነሱ የምልክት ቅርጾች ተካቷል፤ የራስዎን ፕላትፎም ሲፈጥሩ ይህንን ፋይል መግባት አያስፈልግም።
