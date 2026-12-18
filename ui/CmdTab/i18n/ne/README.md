# बहु-स्रोत कमाण्ड स्विच प्यानल

`Tab`, `Select`, `Code` र `store` लाई संयोजन गरेर बनेको जटिल कमाण्ड प्रदर्शन प्यानल; ट्याब शीर्षकभित्र ड्रपडाउन विकल्प समावेश गर्ने, कमाण्ड आउटपुटसँग वास्तविक-समय समन्वय गर्ने र स्थानीय प्राथमिकताहरू स्थायी रूपमा सञ्चय गर्ने सुविधा सहित।

## प्रयोग उदाहरण

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'अनलाइन',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'स्थानीय',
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

## प्यारामिटर र रिटर्न मान

- `dom`：माउन्ट हुने होस्ट नोड
- `tab_li`：ट्याब टुपल सूची `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`，जसमा `opt_li` `[[value, label, meta?], ...]` टुपल सूची हो
- `active_val`：डिफल्ट सक्रिय ट्याबको कुञ्जी-मान
- `store_key`：वैकल्पिक ट्याब चयन स्थायीकरणको कुञ्जी नाम
- रिटर्न `[setLabels, refresh, unmount]`：ट्याब शीर्षकहरू गतिशील रूपमा अद्यावधिक गर्ने, कमाण्ड सामग्री बलपूर्वक रिफ्रेस गर्ने र अनमाउन्ट सफाइ फलन
