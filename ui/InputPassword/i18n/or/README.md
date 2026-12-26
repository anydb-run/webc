# ଦେଖାଯାଉଥିବା ପାସୱାର୍ଡ ଇନପୁଟ ବାକ୍ସ

`webc add InputPassword` ଚାଳାନ୍ତୁ। କମ୍ପୋନେଣ୍ଟଟି [Input](https://webc.site/zh/ui/Input)ର ଫ୍ଲୋଟିଂ ଲେବଲ୍ ଏବଂ ନେଟିଭ୍ ଇନପୁଟ ବାକ୍ସ ପୁନଃବ୍ୟବହାର କରେ। ଡାହାଣ ପାର୍ଶ୍ୱରେ ଥିବା ଆଖି ଆଇକନ୍‌ରେ କ୍ଲିକ୍ କରି ଦୃଶ୍ୟମାନ ଓ ଅଦୃଶ୍ୟ ମଧ୍ୟରେ ଟଗଲ୍ କରନ୍ତୁ; ଇନପୁଟ ମୂଲ୍ୟ ଏବଂ କର୍ସର୍ ଅବସ୍ଥାନ ସଂରକ୍ଷିତ ରହେ।

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('ନୂତନ ପାସୱାର୍ଡ', 'ଦୟାକରି ନୂତନ ପାସୱାର୍ଡ ଭର୍ତ୍ତି କରନ୍ତୁ')
```

- `InputPassword(dom, value?, cls?)` ଡିଫଲ୍ଟ୍ ଭାବରେ ପାସୱାର୍ଡ ଲୁଚାଇ ରଖେ, ପ୍ରାରମ୍ଭିକ ମୂଲ୍ୟ ଖାଲି ଅଟେ। `cls` ପାଇଁ `Sm`, `Err` ଆଦି [Input ଷ୍ଟାଇଲ୍](https://webc.site/zh/ui/Input) ସମର୍ଥିତ।
- ଲଗିନ୍ ପାଇଁ ଡିଫଲ୍ଟ୍ ଭାବରେ `current-password` ବ୍ୟବହୃତ ହୁଏ। ରେଜିଷ୍ଟ୍ରେସନ୍ କିମ୍ବା ପାସୱାର୍ଡ ପୁନଃସେଟ୍ ସମୟରେ `input.autocomplete`କୁ `new-password` ରେ ସେଟ୍ କରନ୍ତୁ।
- `init(label, hint?)` ଦ୍ୱାରା ଲେବଲ୍ ଏବଂ ଫୋକସ୍ ସୂଚନା ଏକକାଳିନେ ଅପଡେଟ୍ ହୁଏ; ସୂଚନା ଛାଡ଼ିଲେ ପୂର୍ବରୁ ଥିବା ସୂଚନା ସଫା ହୋଇଯାଏ। `$i18n` କଲ୍‌ବ୍ୟାକରେ କଲ୍ କରିପରିବ। ଦୃଶ୍ୟକରଣ ବଟନ୍‌ର ସ୍କ୍ରିନ୍‌ରିଡର୍ ପାଠ୍ୟ କମ୍ପୋନେଣ୍ଟ୍ ନିଜେ ଅପଡେଟ୍ କରେ।
- `input.disabled = true` ସେଟ୍ କଲେ ଦୃଶ୍ୟକରଣ ବଟନ୍ ଲୁଚିଯାଏ। `unmount()` କଲ୍ କଲେ ପାସୱାର୍ଡ ଖାଲି ହୁଏ, ନୋଡ୍ ଏବଂ ଲିସ୍ନର ଅପସାରଣ ହୁଏ।
