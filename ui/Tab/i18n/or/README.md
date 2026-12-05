# ଟ୍ୟାବ୍ ପେଜ୍ ସ୍ୱିଚ୍ କମ୍ପୋନେଣ୍ଟ (ବୈକଳ୍ପିକ ପ୍ୟାନେଲ୍ ଏବଂ ସ୍ଥାନୀୟ ସ୍ଥାୟୀକରଣକୁ ସମର୍ଥନ କରେ)

କ୍ରସ୍-ପ୍ଲାଟଫର୍ମ ଟ୍ୟାବ୍ ବାର କମ୍ପୋନେଣ୍ଟ, ଯାହା କେବଳ ନେଭିଗେସନ୍ ଟ୍ୟାବ୍ ସ୍ୱିଚିଂ ଏବଂ ବିଷୟବସ୍ତୁ ପ୍ୟାନେଲ୍ ସହିତ ଟ୍ୟାବ୍ ଭ୍ୟୁ ଦୁହିଁଟିକୁ ସମର୍ଥନ କରେ।

## ବ୍ୟବହାର ଉଦାହରଣ

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## ପାରାମିଟର ଓ ରିଟର୍ନ ମୂଲ୍ୟ

- `dom`：ମାଉଣ୍ଟ କରିବା ପାଇଁ ହୋଷ୍ଟ ନୋଡ୍
- `item_li`：ଟାଗ୍ ଗଠନ ସ୍କୁ `[[val, label, renderPanel?], ...]`, ଯେଉଁଠାରେ `label` ଶୂକ୍ତିକ୍ଷେତ୍ର କିମ୍ବା ଫଙ୍କସନ୍ ସମର୍ଥନ କରେ
- `active_val`：ଡିଫଲ୍ଟ ଚୟନିତ ଆଇଟମ୍ ମାନ
- `onChange(val)`：ଚୟନିତ ଆଇଟମ୍ ପରିବର୍ତ୍ତନ କଲବ୍ୟାକ୍
- `store_key`：ବିକଳ୍ପ `localStorage` ଲୋକାଳିକରଣ କି ନାମ
- ପ୍ରସ୍ତୁତ `[setVal, unmount]`：ସକ୍ରିୟ ରୂପାନ୍ତର ଫଙ୍କସନ୍ ଏବଂ ସଫାକରଣ ଫଙ୍କସନ୍
