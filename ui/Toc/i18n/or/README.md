# ଲେଖାର ବିଷୟବସ୍ତୁ ସାରାଂଶ ନେଭିଗେସନ୍

`Menu` ଏବଂ `scrollSpy` ସଂଯୋଜନ ଉପରେ ଆଧାରିତ ଡାହାଣ ପାର୍ଶ୍ୱରେ ଭାସମାନ ବିଷୟବସ୍ତୁ ସାରାଂଶ ଉପାଦାନ; ଏହା ଲେଖା କଣ୍ଟେନରରୁ `id` ଥିବା ଶୀର୍ଷକଗୁଡ଼ିକୁ ସ୍ୱୟଂଚାଳିତ ଭାବେ ସ୍କାନ୍ କରିବା, ସ୍କ୍ରୋଲ୍ ସହିତ ହାଇଲାଇଟ୍ ସମନ୍ୱୟ କରିବା ଏବଂ SSG ସ୍ଥିର ବିଷୟବସ୍ତୁ ସାରାଂଶକୁ ସିଧାସଳଖ ହାଇଡ୍ରେଟ୍ କରିବାକୁ ସମର୍ଥନ କରେ।

## ବ୍ୟବହାର ଉଦାହରଣ

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR ସ୍ୱୟଂଚାଳିତ ସ୍କାନ୍ ରେଣ୍ଡରିଂ
const [setSource, setTitle, unmount] = Toc(aside, 'ସାରଣୀ', spyScan(article_el))

// SSG ସ୍ଥିର ହାଇଡ୍ରେସନ୍
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## ପାରାମିଟର ଏବଂ ଏକ୍ସପୋର୍ଟ

- ଡିଫଲ୍ଟ ରପ୍ତାନି `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` ସ୍ଥିର ଭାବେ `[[id, label, level, el?], ...]` ଆରେ ହୋଇଥାଏ, ଯାହା `spyScan` ଆଉଟପୁଟ୍ ସହ ସମାନ; ଏହା `[setSource, setTitle, unmount]` ଫେରାଏ; କଣ୍ଟେନର୍‌ରୁ ସ୍କାନ୍ କରିବା ଆବଶ୍ୟକ ହେଲେ ପ୍ରଥମେ `spyScan(container)` କଲ୍ କରନ୍ତୁ
- ନାମିତ ଏକ୍ସପୋର୍ଟ `tocHydrate(root, scroll_view = window, offset = 110)`：ସ୍ଥିର ରେଣ୍ଡରିଂର `.Menu.Toc` ନୋଡ୍‌କୁ ଗ୍ରହଣ କରି ସ୍କ୍ରୋଲ୍ ହାଇଲାଇଟ୍ ସହିତ ବାଇଣ୍ଡ କରେ ଏବଂ ଅନମାଉଣ୍ଟ ଫଙ୍କସନ୍ ଫେରାଏ
