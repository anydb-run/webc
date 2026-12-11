# ଅତ୍ୟନ୍ତ ସରଳ ନେଟିଭ୍ Web DOM ପ୍ରାଇମିଟିଭ୍ ଲାଇବ୍ରେରୀ

କୌଣସି ତୃତୀୟ-ପକ୍ଷ ନିର୍ଭରତା ବିନା ବ୍ରାଉଜର୍‌ର ନେଟିଭ୍ DOM ପରିଚାଳନା、ଇଭେଣ୍ଟ ବାଇଣ୍ଡିଂ ଏବଂ ଆଇଡେମ୍ପୋଟେଣ୍ଟ ସଫା କରିବା ଉପକରଣ ସମୂହ，ହାତ ଲେଖା ବୋଇଲରପ୍ଲେଟ୍ କୋଡ୍‌ର ପ୍ରତିସ୍ଥାପନ କରେ ଏବଂ ହେଡ୍‌ଲେସ୍ DOM ପରୀକ୍ଷଣ ସହ ସୁସଂଗତ।

## ବ୍ୟବହାର ଉଦାହରଣ

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'ନିଶ୍ଚିତ କରନ୍ତୁ')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## ରପ୍ତାନି ଇଣ୍ଟରଫେସ୍

- ନୋଡ୍ ସୃଷ୍ଟି：`$new(tag, cls)`、`$div(cls)`、`$b(cls)`、`$btn(cls)`（ସ୍ୱୟଂଚାଳିତ ଭାବରେ `type="button"` ସେଟ୍ କରେ）、`$span(cls)`、`$a(cls)`、`$img(cls)`、`$scroll(cls)`
- ନୋଡ୍ ପଢ଼ିବା ଓ ଲେଖିବା：`$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$find(root, cls)`、`$style(el, obj)`
- ଟ୍ରି ପରିଚାଳନା：`$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(parent, child)`、`$clear(el)`、`$root()`
- ଇଭେଣ୍ଟ ଏବଂ ସଫା କରିବା：`$on(el, evt, fn, opt)`（`tap -> click` ମ୍ୟାପିଂ ଏବଂ ପ୍ୟାସିଭ୍ ସ୍କ୍ରୋଲ୍ ଶୁଣିବାକୁ ସମର୍ଥନ କରେ）、`$hub(target, evt, fn)`（`WeakMap + Set` ଉପରେ ଆଧାରିତ，ଲକ୍ଷ୍ୟ ଇଭେଣ୍ଟ ଅନୁଯାୟୀ ଏକକ ନେଟିଭ୍ ଲିସେନର୍ ଅଂଶୀଦାର କରେ ଏବଂ ଗଣନା ଶୂନ୍ୟ ହେଲେ ସ୍ୱୟଂଚାଳିତ ଭାବରେ ଅନବାଇଣ୍ଡ କରେ）、`$esc(fn)`、`un = $un(un_li, onDone)`
