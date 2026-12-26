# କ୍ଲାଏଣ୍ଟ୍ ରାଉଟିଂ ଓ ପୃଷ୍ଠା ସ୍ୱିଚିଂ

ଚାରିଟି ଆବଶ୍ୟକ ଫଙ୍କସନ୍ ବ୍ୟବହାର କରି ରାଉଟିଂକୁ ଆରମ୍ଭ କରନ୍ତୁ। ବୈକଳ୍ପିକ ଆଚରଣଗୁଡ଼ିକୁ ବିନ୍ୟାସ କରିବା ପରେ `mount(main)` ଡାକି ମୁଖ୍ୟ କଣ୍ଟେନର୍ ସହ ଯୋଡ଼ନ୍ତୁ, ଯେ ଦ୍ୱାରା ଇନ୍ଟ୍ରା-ସାଇଟ୍ ଲିଙ୍କ୍ଗୁଡ଼ିକୁ ଅବରୋଧ କରିବାର ଆରମ୍ଭ ହୁଏ।

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## ଚାରିଟି ଆବଶ୍ୟକ ଫଙ୍କସନ୍

- `routeParse(pathname, hash)` `[lang, out, hash, canonicalPath?]` ପରିତ୍ୟାଗ କରେ, ଯଥାକ୍ରମେ ଭାଷା, ପୃଷ୍ଠା ଚିହ୍ନ, ଆଙ୍କର ଏବଂ ମାନକ ପାଥ୍।
- `pageLoad(lang, out, signal)` ପୃଷ୍ଠା ଡାଟା ଅଣନ୍ତି ଏବଂ `[RT_OK, page_li, side_li?]` ପରିତ୍ୟାଗ କରେ। ପୃଷ୍ଠା ମିଳିନାହିଁ ତେବେ `[RT_NOT_FOUND, page_li]`, ନେଟୱାର୍କ ବିଫଳ ତେବେ `[RT_NET_ERR, err]` ପରିତ୍ୟାଗ ହୁଏ।
- `viewLoad(page_li, is_nf, signal)` ଭ୍ୟୁ ମଡ୍ୟୁଲ୍ ଲୋଡ୍ କରେ, `is_nf` ଦର୍ଶାଏ ଯେ ଏହା 404 ପୃଷ୍ଠା କି ନୁହେଁ।
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` ଭ୍ୟୁ ମାଉଣ୍ଟ କରେ, ଏବଂ ଏହି ପୃଷ୍ଠାର ଅନମାଉଣ୍ଟ ଫଙ୍କସନ୍ ପରିତ୍ୟାଗ କରିପାରେ।

## ବୈକଳ୍ପିକ ଆଚରଣ

- `setKeepScroll(['ui/index'])` ପୃଷ୍ଠା ଚିହ୍ନ ଅନୁସାରେ ସ୍କ୍ରୋଲ୍ ସ୍ଥାନ ସଂରକ୍ଷଣ କରିବାର ତାଲିକା ନିର୍ଦ୍ଧାରଣ କରେ। ପ୍ରଯାଗ ଛାଡ଼ିବା ସମୟରେ ପାଥ୍ ଓ କୂେରି ପାରାମିଟର ଅନୁସାରେ ସ୍ଥାନ ସଂରକ୍ଷିତ ହୁଏ; ସାଧାରଣ ଲିଙ୍କ୍ ଦ୍ୱାରା ଫେରିବା ସମୟରେ ଭ୍ୟୁ ମାଉଣ୍ଟ ହେବା ପରେ ତୁରନ୍ତ ସ୍ଥାନ ପୁନରୁଦ୍ଧାର ହୁଏ। ଆଙ୍କର ଥିବା ଲିଙ୍କ୍ଗୁଡ଼ିକ ପ୍ରଥମେ ଲକ୍ଷ୍ୟକୁ ପହଞ୍ଚାନ୍ତି, ବ୍ରାଉଜର ଆଗକୁ ଓ ପଛକୁ କ୍ରିୟାରେ ମଧ୍ୟ ଛାଡ଼ିବା ସମୟର ସ୍ଥାନ ପୁନରୁଦ୍ଧାର ହୁଏ।
- `setSkip(prefix_li)` ଅତିକ୍ରମ କରିବାର ପାଥ୍ ପ୍ରିଫିକ୍ସ ସେଟ୍ କରେ। `setHashRoute(true)` ଅଫ୍‌ଲାଇନ୍ ଆଙ୍କର ରାଉଟିଂ ପାଇଁ ବ୍ୟବହୃତ। `setCache(false)` ଏବଂ `setPrefetch(false)` ଯଥାକ୍ରମେ ପୃଷ୍ଠା କ୍ୟାଶ୍ ଓ ହୋଭର ପ୍ରିଫେଚ୍ ଅପରୋକ୍ତ କରେ।
- `setOnStart(fn)` ଅନୁରୋଧ ପୂର୍ବରୁ `fn(url)` ଚାଲି କରେ, ଯାହା ଲୋଡିଂ ସଙ୍କେତ ବନ୍ଦ କରିବାର ଫଙ୍କସନ୍ ପରିତ୍ୟାଗ କରିପାରେ। `setInitialCleanup(fn)` ପ୍ରାରମ୍ଭିକ ପୃଷ୍ଠାର ଅନମାଉଣ୍ଟ ଲଜିକ୍ ପ୍ରଦାନ କରେ।
- `setOnSwap(fn)` ଭ୍ୟୁ ପ୍ରତିସ୍ଥାପନ ପୂର୍ବରୁ `fn(page_li, side_li, route_li, is_nf, signal)` ଚାଲି କରେ। `setOnDone(fn)` ସମ୍ପୂର୍ଣ୍ଣ ହେବା ପରେ `fn(url, canonicalPath, hash, is_nf)` ଚାଲି କରେ। `setOnError(fn)` `fn(url, err)` ଗ୍ରହଣ କରେ।

## ପୃଷ୍ଠା କାର୍ଯ୍ୟ

`go(url, force?)` ନେଭିଗେସନ୍ ଆରମ୍ଭ କରେ, `curState()` ବର୍ତ୍ତମାନର ଅବସ୍ଥା ପଢ଼େ, `cacheClear()` କ୍ୟାଶ୍ ଖାଲି କରେ। ଆପ୍ଲିକେସନ୍ ଛାଡ଼ିବା ସମୟରେ `unmount()` ଡାକନ୍ତୁ, ଯାହା ଚାଲୁଥିବା ଅନୁରୋଧଗୁଡ଼ିକୁ ବନ୍ଦ କରେ, ଲିସେନ୍ରରଗୁଡ଼ିକୁ ହଟାଏ ଓ ବର୍ତ୍ତମାନର ପୃଷ୍ଠାକୁ ଅନମାଉଣ୍ଟ କରେ।
