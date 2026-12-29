# मोबाइल आणि एसएमएस लॉगिन प्लगइन

[Auth](../Auth/) साठीचे स्वतंत्र मोबाइल चॅनेल प्लगइन; गरजेनुसार एसएमएस लॉगिन, मोबाइल पासवर्ड लॉगिन, पडताक्षर पाठवणे, पासवर्ड रीसेट आणि नोंदणी कॉलबॅक या सुविधा समाविष्ट करते.

## वापर

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- पॅरामीटर स्थानानुसार पाठवा: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`।
- मोबाइल पासवर्ड लॉगिन आणि एसएमएस लॉगिन दोन्ही एकात्रून सक्रिय केल्यास, वरील टॅबमध्ये गरजेनुसार [DropChoice](../DropChoice/) डायनॅमिकपणे लोड होऊन उप-पद्धतींमध्ये स्विच करण्याची सुविधा देते.
- यांपैकी केवळ एक पद्धत सक्रिय केल्यास `DropChoice` लोड होत नाही.
- [InputPhone](../InputPhone/) हे मोबाइल फॉर्म उघडल्यावरच डायनॅमिक `import` वापरून गरजेनुसार लोड होते.
