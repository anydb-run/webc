# ମୋବାଇଲ୍ ଓ SMS ଲଗଇନ୍ ପ୍ଲଗିନ୍

[Auth](../Auth/) ପାଇଁ ସ୍ୱାଧୀନ ମୋବାଇଲ୍ ଚ୍ୟାନେଲ୍ ପ୍ଲଗିନ୍; ଆବଶ୍ୟକତା ଅନୁସାରେ SMS ଲଗଇନ୍, ମୋବାଇଲ୍ ପାସୱାର୍ଡ ଲଗଇନ୍, ଯାଞ୍ଚକୋଡ୍ ପଠାଇବା, ପାସୱାର୍ଡ ପୁନଃସେଟ୍ କରିବା ଏବଂ ରେଜିଷ୍ଟ୍ରେସନ୍ କଲ୍‌ବ୍ୟାକ୍ ଇନ୍‌ଜେକ୍ଟ କରେ।

## ବ୍ୟବହାର

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- ପାରାମିଟରଗୁଡ଼ିକୁ ସ୍ଥାନ ଅନୁସାରେ ପାସ୍ କରାଯାଏ: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`।
- ମୋବାଇଲ୍ ପାସୱାର୍ଡ ଲଗଇନ୍ ଓ SMS ଲଗଇନ୍ ଉଭୟ ସକ୍ରିୟ କରାଗଲେ, ଉପର ଟ୍ୟାବ୍‌ଗୁଡ଼ିକ ଆବଶ୍ୟକତା ଅନୁସାରେ ଡାଇନାମିକ୍‌ ଭାବେ [DropChoice](../DropChoice/) ଲୋଡ୍ କରି ଉପ-ପଦ୍ଧତି ବଦଳାଇବାର ବିକଳ୍ପ ପ୍ରଦାନ କରିବ।
- କେବଳ ଗୋଟିଏ ପଦ୍ଧତି ସକ୍ରିୟ କରାଗଲେ `DropChoice` ଲୋଡ୍ ହେବ ନାହିଁ।
- [InputPhone](../InputPhone/) ମୋବାଇଲ୍ ଫର୍ମ ଖୋଲିବାବେଳେ ହିଁ ଡାଇନାମିକ୍ `import` ମାଧ୍ୟମରେ ଆବଶ୍ୟକତା ଅନୁସାରେ ଲୋଡ୍ ହୁଏ।
