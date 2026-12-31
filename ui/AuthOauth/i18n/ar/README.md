# إضافة تسجيل الدخول بتفويض طرف ثالث

إضافة مستقلة لتسجيل الدخول بحسابات طرف ثالث موجهة إلى [Auth](../Auth/)، تدمج استدعاءات التفويض وقائمة المنصات حسب الحاجة، وتحمّل [DropBar](../DropBar/) ديناميكيًا عند فتح نموذج تسجيل الدخول.

## الاستخدام

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- تُمرَّر المعلمات بالترتيب: `(authorize, provider_li)`.
- تنسيق كل عنصر هو `[اسم العرض، فئة CSS، المعرّف الرقمي للمنصة]`، ويتعيّن على المعرّف تجنّب الأرقام من `1` إلى `8`.
- يتضمّن ملف `provider_li.js` تسع منصات شائعة وأنماط أيقونات مرافقة؛ ويمكن تخطّي استيراد هذا الملف عند تخصيص منصات.
