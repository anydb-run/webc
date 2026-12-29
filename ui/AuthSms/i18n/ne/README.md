# मोबाइल र एसएमएस लगइन प्लगइन

[Auth](../Auth/) का लागि स्वतन्त्र मोबाइल च्यानल प्लगइन, जसले आवश्यकताअनुसार एसएमएस लगइन, मोबाइल पासवर्ड लगइन, भेरिफिकेशन कोड पठाउने, पासवर्ड रिसेट गर्ने र दर्ता कलब्याक समावेश गर्छ।

## प्रयोग

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- प्यारामिटरहरू स्थानअनुसार पास गरिन्छ: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`।
- मोबाइल पासवर्ड लगइन र एसएमएस लगइन दुवै सक्रिय गर्दा, माथिल्लो ट्याबले आवश्यकताअनुसार डायनामिक रूपमा [DropChoice](../DropChoice/) लोड गरेर उपविधि स्विच गर्ने सुविधा उपलब्ध गराउँछ।
- यसमध्ये केवल एउटा विधि सक्रिय गर्दा `DropChoice` लोड हुँदैन।
- [InputPhone](../InputPhone/) मोबाइल फर्म खोल्दा मात्र डायनामिक `import` मार्फत आवश्यकताअनुसार लोड हुन्छ।
