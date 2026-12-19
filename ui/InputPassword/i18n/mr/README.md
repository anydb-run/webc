# पासवर्ड पाहता येणारा इनपुट बॉक्स

`webc add InputPassword` चालवा. हा घटक [Input](https://webc.site/zh/ui/Input) चे फ्लोटिंग लेबल आणि नेटिव्ह इनपुट बॉक्स पुनर्वापर करतो. उजवीकडील डोळ्याच्या चिन्हावर क्लिक केल्यास दिसणे–लपवणे स्थितीत बदल होतो; इनपुट मूल्य आणि कर्सर स्थान कायम राहते.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('नवा पासवर्ड', 'कृपया नवा पासवर्ड प्रविष्ट करा')
```

- `InputPassword(dom, value?, cls?)` डीफॉल्टने पासवर्ड लपवतो; सुरुवातीचे मूल्य रिक्त असते. `cls` मध्ये `Sm`, `Err` यांसारखी [Input शैली](https://webc.site/zh/ui/Input) स्वीकारली जाते.
- लॉगिनमध्ये डीफॉल्टने `current-password` वापरले जाते. नोंदणी किंवा पासवर्ड रीसेट करताना `input.autocomplete` ला `new-password` वर सेट करा.
- `init(label, hint?)` एकाच वेळी लेबल आणि फोकस संकेत अद्ययावत करते; संकेत वगळल्यास जुना संकेत हटवला जातो. हे `$i18n` कॉलबॅकमध्ये कॉल करता येते. पाहण्याच्या बटणासाठीचा स्क्रीन-रीडर मजकूर घटक स्वतः अद्ययावत करतो.
- `input.disabled = true` सेट केल्यास पाहण्याचे बटण लपवले जाते. `unmount()` कॉल केल्यास पासवर्ड साफ होतो आणि नोड तसेच लिसनर हटवले जातात.
