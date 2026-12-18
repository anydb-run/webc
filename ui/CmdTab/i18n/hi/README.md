# बहु-स्रोत कमांड स्विचिंग पैनल

`Tab`, `Select`, `Code` और `store` के संयुक्त कमांड प्रदर्शन पैनल, जो टैब शीर्षक में ड्रॉपडाउन विकल्प एम्बेड करने, कमांड आउटपुट के साथ रीयल-टाइम लिंकेज और स्थानीय प्राथमिकताओं को स्थायी रूप से सहेजने का समर्थन करता है।

## उपयोग का उदाहरण

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'ऑनलाइन',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'लोकल',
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

## पैरामीटर और रिटर्न मान

- `dom`：माउंटिंग होस्ट नोड
- `tab_li`: टैब टुपल सूची `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, जिसमें `opt_li` `[[value, label, meta?], ...]` टुपल सूची है
- `active_val`：डिफ़ॉल्ट रूप से सक्रिय टैब की-वैल्यू
- `store_key`：वैकल्पिक टैब चयन के स्थायीकरण हेतु कुंजी नाम
- लौटाता है `[setLabels, refresh, unmount]`：टैब शीर्षक को गतिशील रूप से अपडेट करने, कमांड सामग्री को ज़बरदस्ती रीफ़्रेश करने और अनमाउंट क्लीनअप फ़ंक्शन।
