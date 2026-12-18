# बहु-स्रोत कमांड स्विचिंग पॅनेल

`Tab`, `Select`, `Code` आणि `store` यांचे संयुक्त कमांड प्रदर्शन पॅनेल; टॅब शीर्षकांमध्ये ड्रॉप-डाउन पर्याय समाविष्ट करणे, कमांड आउटपुटसोबत रिअल-टाइम समन्वय आणि स्थानिक प्राधान्यांचे स्थायित्व यांचे समर्थन.

## वापराचे उदाहरण

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'ऑनलाइन'
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'स्थानिक'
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

## पॅरामीटर आणि रिटर्न मूल्ये

- `dom`: माउंट करण्यासाठीचे होस्ट नोड
- `tab_li`：टॅब ट्यूपल यादी `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`，जिथे `opt_li` ही `[[value, label, meta?], ...]` ट्यूपल यादी आहे
- `active_val`: डीफॉल्टने सक्रिय केलेल्या टॅबचे की-वॅल्यू
- `store_key`: पर्यायी टॅब-निवड स्थायित्व की-नाव
- रिटर्न करते `[setLabels, refresh, unmount]`: टॅबची शीर्षके गतिशीलरीत्या अद्ययावत करणे, कमांड मजकूर सक्तीने रिफ्रेश करणे आणि अनमाउंट करून सफाई करण्याचे फंक्शन
