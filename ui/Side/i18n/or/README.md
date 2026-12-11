# Side ପାର୍ଶ୍ୱ ଡ୍ରୟର ପ୍ୟାନେଲ୍

କାଚ ସଦୃଶ ସ୍ଲାଇଡ୍-ଆଉଟ୍ ପାର୍ଶ୍ୱ ଡ୍ରୟର କମ୍ପୋନେଣ୍ଟ, ଯେଉଁଥିରେ `ui/Scroll` ଭର୍ଚୁଆଲ୍ ସ୍କ୍ରୋଲିଂ, ମାସ୍କ୍‌ ଦ୍ୱାରା ବନ୍ଦ କରିବା, Esc ଶର୍ଟକଟ୍ କୀ ଏବଂ ମୋବାଇଲ୍‌ରେ ସ୍ୱାଇପ୍ ଗେସ୍ଚର୍‌ ଦ୍ୱାରା ବନ୍ଦ କରିବା ଅନ୍ତର୍ନିହିତ ଅଛି।

## ବ୍ୟବହାର

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'ଡ୍ରୟର ବିଷୟବସ୍ତୁ'
  item.onclick = close
  body.append(item)
})

side.open()
```

## ପାରାମିଟର୍

- `dom`: ଡ୍ରୟର ନୋଡ୍‌କୁ ମାଉଣ୍ଟ କରୁଥିବା ପିତୃ କଣ୍ଟେନର୍
- `side`: ସ୍ଲାଇଡ୍-ଆଉଟ୍ ଦିଗ, ବାଛିହେବାଯୋଗ୍ୟ ମୂଲ୍ୟଗୁଡ଼ିକ ହେଲା `'left'` (ଡିଫଲ୍ଟ), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: ବିଷୟବସ୍ତୁ ରେଣ୍ଡରିଂ କଲ୍‌ବ୍ୟାକ୍, ଯାହା ଏକ କ୍ଲିନଅପ୍ ଫଙ୍କସନ୍ ଫେରାଇପାରେ
- `onClose`: ବନ୍ଦ ହେବାବେଳେ ଟ୍ରିଗର୍ ହେଉଥିବା କଲ୍‌ବ୍ୟାକ୍

`{ open, close, toggle, isOpen, body, sync, unmount }` ଫେରାଏ।
