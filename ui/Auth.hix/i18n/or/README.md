# RPC ପାଇଁ ଲଗଇନ୍ ଆବଶ୍ୟକ ହେଲେ ସ୍ୱୟଂଚାଳିତ ଭାବେ ଲଗଇନ୍ ଡାୟାଲଗ୍‌ ଖୋଲିବ

`webc add Auth.hix` ଚଲାଇ [Auth](https://webc.site/zh/ui/Auth) ଏବଂ RPC ଆଡାପ୍ଟର୍ ଇନ୍‌ଷ୍ଟଲ୍ କରନ୍ତୁ। ସମଗ୍ର ସାଇଟ୍ ପୂର୍ବରୁ [api ର init(url)](https://webc.site/zh/ui/api) କଲ୍ କରିଥିଲେ, କେବଳ ଆକାଉଣ୍ଟ ପରିଚାଳନା ଇନିସିଆଲାଇଜ୍ କରି ଲଗ୍‌ଇନ୍ ପଦ୍ଧତି ବାଛନ୍ତୁ; ପପ୍‌ଅପ୍‌କୁ ପୁନଃ ବାଇଣ୍ଡ୍ କରିବାର ଆବଶ୍ୟକତା ନାହିଁ।

## ପୃଥକ ଭାବେ ସଂଯୋଗ

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## ଆକାଉଣ୍ଟ ଇଣ୍ଟରଫେସ୍‌ର ରିଟର୍ନ ମୂଲ୍ୟ

ଆଡାପ୍ଟର୍ ସିଧାସଳଖ [Auth ର ଆକାଉଣ୍ଟ ଇଣ୍ଟରଫେସ୍](https://webc.site/zh/ui/Auth) ବ୍ୟବହାର କରେ। ସଂଯୋଗରୁ ଜେନେରେଟ୍ ହୋଇଥିବା RPC ବ୍ୟବହାର କରିବାବେଳେ, ନିମ୍ନରେ ପ୍ରତ୍ୟେକ ଫଙ୍କସନ୍ ସଫଳ ହେବା ପରେ ମିଳୁଥିବା ଫଳାଫଳ ଦିଆଯାଇଛି।

- `accountLi()` `[uid, name, state, method, account?, avatar?]` ରେ ଗଠିତ ଏକ ଆରେ ଫେରାଏ; ଖାଲି ତାଲିକା ପାଇଁ `[]` ଫେରାଏ। ତୃତୀୟ-ପକ୍ଷ ଆକାଉଣ୍ଟର `method` ହେଉଛି ପ୍ଲାଟଫର୍ମ ID, ପ୍ଲାଟଫର୍ମ ନାମକୁ ଫ୍ରଣ୍ଟଏଣ୍ଡ୍ ଅନୁବାଦ କରେ। ବୈକଳ୍ପିକ `avatar` ହେଉଛି ଆଭାଟାର୍ ଠିକଣା।
- `loginEmail(email, password)` ଏବଂ `switchAccount(uid)` `[uid, name]` ଫେରାଏ। ମୋବାଇଲ୍ ପାସୱାର୍ଡ, SMS ଏବଂ ତୃତୀୟ-ପକ୍ଷ ଲଗ୍‌ଇନ୍ ମଧ୍ୟ ଏହି ଫର୍ମାଟ୍ ବ୍ୟବହାର କରେ।
- `signout(uid)`、`signoutAll()` ଏବଂ `forget(uid)` `ACCEPTED`（1） ଫେରାଏ। ଅପରେସନ୍ ପ୍ରତ୍ୟାଖ୍ୟାତ ହେଲେ `REJECTED`（0） ଫେରାଏ, ଲଗ୍‌ଇନ୍ ସମୟରେ ଆକାଉଣ୍ଟ ରେଜିଷ୍ଟର୍ ହୋଇନଥିଲେ `NOT_REGISTERED`（-1） ଫେରାଏ। ଅନୁରୋଧରେ ତ୍ରୁଟି ହେଲେ ସିଧାସଳଖ ଏକ୍ସେପ୍ସନ୍ ଥ୍ରୋ ହୁଏ।

## ଲଗ୍‌ଇନ୍ ପପ୍‌ଅପ୍ ଏବଂ ମୂଳ ଅନୁରୋଧ

- `authHix()` `authDialog` କୁ RPC ସହ ବାଇଣ୍ଡ୍ କରେ। କଷ୍ଟମ୍ ପପ୍‌ଅପ୍ ବ୍ୟବହାର କରିବାବେଳେ `init(dialog)` କଲ୍ କରନ୍ତୁ; ଉଭୟ ପଦ୍ଧତି ଅନ୍‌ବାଇଣ୍ଡ୍ ଫଙ୍କସନ୍ ଫେରାଏ।
- `dialog()` `[result, close]` ଫେରାଏ। ଲଗ୍‌ଇନ୍ ସଫଳ ହେଲେ `await result` ରୁ `[uid, name]` ମିଳେ, ଆଉ ବନ୍ଦ ହେଲେ `false` ମିଳେ। `close()` କେବଳ ଇଣ୍ଟରଫେସ୍ ବନ୍ଦ କରେ; ପୂର୍ବରୁ ଦାଖଲ ହୋଇଥିବା ଲଗ୍‌ଇନ୍ ଚାଲୁ ରହେ।
- `NeedSignin` ମିଳିଲେ, ସମକାଳୀନ ଅନୁରୋଧଗୁଡ଼ିକ ଏକ ପପ୍‌ଅପ୍ ବ୍ୟବହାର କରନ୍ତି। ପ୍ରତ୍ୟେକ ଅନୁରୋଧ ତଥାପି ମୂଳ ସ୍ଥିତିରେ ହିଁ ବିଫଳ ହୁଏ; ଲଗ୍‌ଇନ୍ ସଫଳ ହେବା ପରେ ପୁନଃପ୍ରୟାସ କରିବେ କି ନାହିଁ ତାହା ବ୍ୟବସାୟିକ ଲଜିକ୍ ନିର୍ଣ୍ଣୟ କରେ। ଆକାଉଣ୍ଟ ପରିଚାଳନା ଇନିସିଆଲାଇଜ୍ ହୋଇନଥିଲେ ପପ୍‌ଅପ୍ ଦେଖାଯାଏ ନାହିଁ।
- ସାଇଟ୍ ସୁଇଚ୍ କରିବାବେଳେ `offDialog()` କଲ୍ କରି ପପ୍‌ଅପ୍ ବନ୍ଦ କରନ୍ତୁ ଏବଂ ବାଇଣ୍ଡିଂ ରଦ୍ଦ କରନ୍ତୁ; ତା’ପରେ `offEmail()`、`offAccounts()` ଏବଂ `offRpc()` କଲ୍ କରି ଅନ୍ୟାନ୍ୟ କନଫିଗରେସନ୍ ମୁକ୍ତ କରନ୍ତୁ।
