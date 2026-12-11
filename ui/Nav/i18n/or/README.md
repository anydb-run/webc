# ସ୍ୱଚ୍ଛ ଭାସମାନ ସିଲିଂ ନେଭିଗେସନ୍ ବାର୍

ସ୍ୱଚ୍ଛ, ଫ୍ରେମ୍‌ହୀନ ଏବଂ ଉଭୟ ପାର୍ଶ୍ୱରେ ସ୍ଲଟ୍ ଥିବା ନେଭିଗେସନ୍ ବାର୍, ଯାହା `Lg` ଲେଆଉଟ୍ ଟୋକେନ୍ `--w-max` ଓ `--pad-x` ସେୟାର୍ କରି ତଳର ବିଷୟବସ୍ତୁ ସହ ବାମ ଓ ଡାହାଣ ପାର୍ଶ୍ୱରେ ସମାନ୍ୱିତ ରହେ; ସ୍କ୍ରୋଲ୍ କଣ୍ଟେନର୍‌ରେ ତଳକୁ ସ୍କ୍ରୋଲ୍ କଲେ ସ୍ୱୟଂଚାଳିତ ଭାବେ ସଙ୍କୁଚିତ ହେବା ଏବଂ ଉପରକୁ ସ୍କ୍ରୋଲ୍ କଲେ ଭାସି ବାହାରିବାକୁ ସମର୍ଥନ କରେ, ତଥା `rx.hook(true)` ଆଧାରିତ `[onNav, navEmit]` ଏକ୍ସପୋର୍ଟ କରି ସମଗ୍ର ପୃଷ୍ଠାରେ `--nav-top` ଭଳି ବାହ୍ୟ ସ୍ଥିତି ସହ ସମନ୍ୱୟ କରିବାରେ ସହାୟକ ହୁଏ।

## ବ୍ୟବହାର ଉଦାହରଣ

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## ପାରାମିଟର୍ ଓ ଏକ୍ସପୋର୍ଟ

- ଡିଫଲ୍ଟ ଏକ୍ସପୋର୍ଟ `Nav(dom, scroll_view, onState)`：ବାମ ଓ ଡାହାଣ ସ୍ଲଟ୍ ତଥା ସ୍କ୍ରୋଲ୍ ଅନୁଯାୟୀ ଦେଖାଯିବା/ଲୁଚିବା ଲିସେନର୍ ମାଉଣ୍ଟ କରେ ଏବଂ `[left, right, unmount]` ଫେରାଏ
- ନାମିତ ଏକ୍ସପୋର୍ଟ `navBind(root, scroll_view, onState)`、`onNav(fn)`、`navEmit(hide, floated)`：ବିଦ୍ୟମାନ ନେଭିଗେସନ୍ ନୋଡ୍‌କୁ ବାଇଣ୍ଡ କରେ ଏବଂ ଦେଖାଯିବା/ଲୁଚିବା ସ୍ଥିତିର ବିଜ୍ଞପ୍ତି ସେୟାର୍ କରେ
