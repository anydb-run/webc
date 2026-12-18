# ट्याब स्विचिङ कंपोनेन्ट (सुचारु भित्री कुना र स्थायित्व समर्थन सहित)

क्रस-प्लेटफर्म ट्याब बार कम्पोनेन्ट, जसले शुद्ध नेभिगेसन स्विचिङ, कस्टम ट्याब रेन्डरिङ र सामग्री प्यानल सहितको सुचारु भित्री-कुना ट्याब दृश्यलाई समर्थन गर्छ।

## प्रयोगको उदाहरण

```js
const [setVal, setLabels, unmount] = Tab(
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

## प्यारामिटर र रिटर्न मानहरू

- `dom`: माउन्ट गरिने होस्ट नोड
- `item_li`: ट्याब कन्फिगरेसन ऐरे `[[val, label, renderPanel?, labelRender?], ...]`, `label` सधैं स्ट्रिङ हुन्छ, `labelRender(btn)` ले बटनभित्र कस्टम सामग्री माउन्ट गर्न प्रयोग हुन्छ
- `active_val`: डिफल्ट रूपमा चयनित आइटमको मान
- `onChange(val)`: चयनित आइटम परिवर्तन भएपछि चल्ने कलब्याक
- `store_key`: वैकल्पिक `localStorage` स्थायित्व कुञ्जीको नाम
- `[setVal, setLabels, unmount]` फिर्ता गर्छ: सक्रिय रूपमा स्विच गर्ने फलन, स्थानअनुसार ट्याब टेक्स्ट अपडेट गर्ने फलन `setLabels([label, ...])`, र क्लिनअप फलन
