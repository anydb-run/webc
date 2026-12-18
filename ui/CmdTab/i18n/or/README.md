# ବହୁ-ସ୍ରୋତ କମାଣ୍ଡ ସ୍ୱିଚିଂ ପ୍ୟାନେଲ୍

ଏକ ସଂଯୁକ୍ତ କମାଣ୍ଡ ପ୍ରଦର୍ଶନ ପ୍ୟାନେଲ୍ ଯାହା `Tab`、`Select`、`Code` ଓ `store` କୁ ସଂଯୋଜିତ କରେ; ଟ୍ୟାବ୍ ଶୀର୍ଷକରେ ଡ୍ରପ୍‌ଡାଉନ୍ ବିକଳ୍ପ ସନ୍ନିବେଶ, ରିଅଲ୍‌ଟାଇମ୍ କମାଣ୍ଡ ଆଉଟପୁଟ୍ ସମନ୍ୱୟ ଏବଂ ସ୍ଥାନୀୟ ପସନ୍ଦର ସ୍ଥାୟୀକରଣକୁ ସମର୍ଥନ କରେ।

## ବ୍ୟବହାର ଉଦାହରଣ

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'ଅନ୍ଲାଇନ୍',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'ଲୋକାଲ୍',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## ପାରାମିଟର୍ ଏବଂ ପ୍ରତ୍ୟାହୃତ ମୂଲ୍ୟ

- `dom`：ମାଉଣ୍ଟ ହୋଷ୍ଟ ନୋଡ୍
- `tab_li` : ଟାବ୍ ଟୁପଲ୍ ଲିଷ୍ଟ `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, ଯେଉଁଥିରେ `opt_li` ହେଉଛି `[[value, label, meta?], ...]` ଟୁପଲ୍ ଲିଷ୍ଟ
- `active_val`：ଡିଫଲ୍ଟ ସକ୍ରିୟ ଟ୍ୟାବ୍‌ର କୀ-ମୂଲ୍ୟ
- `store_key`：ବୈକଳ୍ପିକ ଟ୍ୟାବ୍-ନିର୍ବାଚନ ସ୍ଥାୟୀକରଣ କୀ-ନାମ
- ରିଟର୍ନ `[setLabels, refresh, unmount]`：ଟ୍ୟାବ୍ ଶୀର୍ଷକ ଡାଇନାମିକ୍ ଅପଡେଟ୍, କମାଣ୍ଡ ବିଷୟବସ୍ତୁ ବାଧ୍ୟତାମୂଳକ ରିଫ୍ରେଶ୍ ଏବଂ ଅନମାଉଣ୍ଟ୍ କ୍ଲିନିଂ ଫଙ୍କସନ୍
