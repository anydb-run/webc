# ବର୍ଷ ଅନୁସାରେ ଗ୍ରୁପ୍ କରାଯାଇଥିବା ତାରିଖ କାର୍ଡ ସମୟରେଖା ନେଭିଗେସନ୍

ବ୍ଲଗ୍ ପୋଷ୍ଟ ତାଲିକା ଏବଂ ସଂସ୍କରଣ ଲଗ୍ ପାଇଁ ଉଦ୍ଦିଷ୍ଟ ଷ୍ଟିକି ବର୍ଷ ସମୟରେଖା ନେଭିଗେସନ୍; ଡେସ୍କଟପରେ ବାହ୍ୟ ଛାୟାବିହୀନ ଲିକ୍ୱିଡ୍-ଗ୍ଲାସ୍ କାର୍ଡ ଏବଂ `3px double` ଚୟନ ବକ୍ସ ସହିତ ପ୍ରଦର୍ଶିତ ହୁଏ, ମୋବାଇଲରେ (`<= 860px`) ସ୍ୱୟଂଚାଳିତ ଭାବରେ ଅନୁଭୂମିକ ସ୍ନାପିଂ ସ୍ଲାଇଡରେ ସଙ୍କୁଚିତ ହୋଇ `Side` ସମ୍ପୂର୍ଣ୍ଣ ଆର୍କାଇଭ୍ ଡ୍ରୟର ସହିତ ରହେ, ଏବଂ CSR ରେଣ୍ଡରିଂ ଓ SSG ସ୍ଥିର ହାଇଡ୍ରେସନକୁ ସମର୍ଥନ କରେ।

## ବ୍ୟବହାର ଉଦାହରଣ

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'ବ୍ଲଗ୍',
  [['2026', [['ଇଞ୍ଜିନ୍ ରିଲିଜ୍', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// ପ୍ରଗତିଶୀଳ ହାଇଡ୍ରେସନ ସ୍ଥିର DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## ପାରାମିଟର ଏବଂ ଏକ୍ସପୋର୍ଟ

- ଡିଫଲ୍ଟ ଏକ୍ସପୋର୍ଟ `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: `{ setGroups, setActive, setTitle, unmount }` ଫେରାଏ
- ନାମକ ଏକ୍ସପୋର୍ଟ `timelineHydrate(root, pop_dom, onPick)`: ମୋବାଇଲ ହାଇଲାଇଟ କାର୍ଡକୁ କେନ୍ଦ୍ରିତ କରେ ଏବଂ ଟ୍ରିଗର ବଟନ ପାଇଁ ଆର୍କାଇଭ୍ ଡ୍ରୟର ଲଗାଏ, ଅନମାଉଣ୍ଟ ଫଙ୍କସନ ଫେରାଏ
