# ବର୍ଷ ଅନୁସାରେ ଗ୍ରୁପ୍ କରାଯାଇଥିବା ତାରିଖ କାର୍ଡ ସମୟରେଖା ନେଭିଗେସନ୍

ବ୍ଲଗ୍ ଲେଖା ତାଲିକା ଓ ସଂସ୍କରଣ ଲଗ୍ ପାଇଁ ବର୍ଷ ଅନୁସାରେ ଗ୍ରୁପ୍ କରାଯାଇଥିବା ତାରିଖ କାର୍ଡ ତାଲିକା, ଡେସ୍କଟପ୍‌ରେ ଏହା ଷ୍ଟିକିଂ ସାଇଡ୍‌ବାର ହିସାବେ ଦେଖାଯାଏ, ଆଉ ସଂକୀର୍ଣ୍ଣ ସ୍କ୍ରିନ୍‌ରେ (`<= 860px`) ପୃଷ୍ଠା-ପ୍ରସ୍ଥର ସାଧାରଣ ତାଲିକାକୁ ଡିଗ୍ରେଡ୍ ହୁଏ। ଏହା CSR ରେଣ୍ଡରିଂ ଓ SSG ଷ୍ଟାଟିକ୍ ହାଇଡ୍ରେସନ୍‌କୁ ସମର୍ଥନ କରେ।

## ବ୍ୟବହାର ଉଦାହରଣ

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'ବ୍ଲଗ୍',
  [['2026', [['ଇଞ୍ଜିନ୍ ରିଲିଜ୍', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// ପ୍ରଗ୍ରେସିଭ୍ ହାଇଡ୍ରେସନ୍ ସହ ଷ୍ଟାଟିକ୍ DOM (ଟ୍ୟାଗ୍ ଡ୍ରପ୍‌ଡାଉନ୍ ଫିଲ୍ଟର୍ ମାଉଣ୍ଟ୍)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## ପାରାମିଟର ଏବଂ ଏକ୍ସପୋର୍ଟ

- ଡିଫଲ୍ଟ ଏକ୍ସପୋର୍ଟ `Timeline(dom, title, group_li, onPick, extraRender)`:`{ setGroups, setActive, setTitle, unmount }` ଫେରାଏ
- ନେମ୍ଡ ଏକ୍ସପୋର୍ଟ `timelineHydrate(root)`:SSR ଦ୍ୱାରା ସିଧାସଳଖ ରେଣ୍ଡର୍ ହୋଇଥିବା `.TagFilter` ଡ୍ରପ୍‌ଡାଉନ୍‌କୁ `ui/TagFilter` ଭାବେ ହାଇଡ୍ରେଟ୍ କରେ, କାର୍ଡର `data-tag` ଅନୁସାରେ ମେଳ ନ ଖାଉଥିବା କାର୍ଡ ଓ ଖାଲି ବର୍ଷଗୁଡ଼ିକୁ ଲୁଚାଏ, ଏବଂ ଏକ ଅନମାଉଣ୍ଟ ଫଙ୍କସନ୍ ଫେରାଏ
