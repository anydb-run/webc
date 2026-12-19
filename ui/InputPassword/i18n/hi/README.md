# पासवर्ड दिखाई देने वाला इनपुट बॉक्स

`webc add InputPassword` चलाएँ। कंपोनेंट [Input](https://webc.site/zh/ui/Input) का फ्लोटिंग लेबल और नेटिव इनपुट बॉक्स पुनः उपयोग करता है। दाईं ओर के आँख के आइकन पर क्लिक करने से डिस्प्ले/छुपाई टॉगल होती है, इनपुट मान और कार्सर स्थिति बनी रहती है।

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('नया पासवर्ड', 'नया पासवर्ड दर्ज करें')
```

- `InputPassword(dom, value?, cls?)` डिफ़ॉल्ट रूप से पासवर्ड छिपा रखता है, प्रारम्भिक मान खाली होता है। `cls` में `Sm`, `Err` आदि [Input स्टाइल](https://webc.site/zh/ui/Input) समर्थित हैं।
- लॉगिन में डिफ़ॉल्ट रूप से `current-password` उपयोग होता है। रजिस्ट्रेशन या पासवर्ड रीसेट करते समय `input.autocomplete` को `new-password` पर सेट करें।
- `init(label, hint?)` लेबल और फोकस हिंट एक साथ अपडेट करता है; हिंट छोड़ने पर पुराना हिंट हट जाता है। इसे `$i18n` कॉलबैक में कॉल किया जा सकता है। व्यू बटन का स्क्रीन-रीडर टेक्स्ट कंपोनेंट स्वयं अपडेट करता है।
- `input.disabled = true` सेट करने पर व्यू बटन छिपा दिया जाता है। `unmount()` कॉल करने पर पासवर्ड खाली हो जाता है और नोड तथा लिसनर हटाए जाते हैं।
