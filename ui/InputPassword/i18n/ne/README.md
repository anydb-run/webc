# पासवर्ड हेर्न सकिने इनपुट बक्स

`webc add InputPassword` चलाउनुहोस्। यो कम्पोनेन्टले [Input](https://webc.site/zh/ui/Input) को फ्लोटिङ लेबल र नेटिभ इनपुट बक्स पुनःप्रयोग गर्छ। दायाँपट्टिको आँखा आइकनमा क्लिक गरेर पासवर्ड देखाउने र लुकाउने अवस्था स्विच गर्न सकिन्छ, इनपुट मान र कर्सर स्थान कायम रहन्छ।

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('नयाँ पासवर्ड', 'कृपया नयाँ पासवर्ड प्रविष्ट गर्नुहोस्')
```

- `InputPassword(dom, value?, cls?)` ले डिफल्ट रूपमा पासवर्ड लुकाउँछ, सुरुवाती मान खाली हुन्छ। `cls` ले `Sm`, `Err` जस्ता [Input स्टाइलहरू](https://webc.site/zh/ui/Input) समर्थन गर्छ।
- लगइनमा डिफल्ट रूपमा `current-password` प्रयोग हुन्छ। रजिस्ट्रेसन वा पासवर्ड रिसेट गर्दा `input.autocomplete` लाई `new-password` मा सेट गर्नुहोस्।
- `init(label, hint?)` ले एकैपटक लेबल र फोकस संकेत अपडेट गर्छ; संकेत नदिँदा पुरानो संकेत मेटिन्छ। `$i18n` कलब्याकभित्र पनि कल गर्न सकिन्छ। हेर्ने बटनको स्क्रिन-रीडिङ टेक्स्ट कम्पोनेन्टले आफैँ अपडेट गर्छ।
- `input.disabled = true` सेट गर्दा हेर्ने बटन लुकिन्छ। `unmount()` कल गर्दा पासवर्ड सफा हुन्छ र नोड तथा लिसनरहरू हटाइन्छन्।
