# فتح مربع تسجيل الدخول تلقائيًا عند تطلّب خدمة RPC تسجيل الدخول

شغّل الأمر `webc add Auth.hix` لتثبيت [Auth](https://webc.site/zh/ui/Auth) ومحوّل RPC. عندما يكون الموقع بأكمله قد استدعى [init(url) الخاص بـ api](https://webc.site/zh/ui/api)، يكفي تهيئة إدارة الحسابات واختيار طريقة تسجيل الدخول دون الحاجة إلى إعادة ربط النافذة المنبثقة.

## التكامل المنفصل

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## القيم المُرجعة من واجهة الحسابات

يستخدم المحوّل [واجهة الحسابات الخاصة بـ Auth](https://webc.site/zh/ui/Auth) مباشرةً. عند ربط RPC المُولّدة، توضح القائمة أدناه النتائج بعد نجاح كل دالة.

- تُرجع `accountLi()` مصفوفة تتكوّن من `[uid, name, state, method, account?, avatar?]`، وتُرجع قائمة فارغة `[]` عند الخلوّ. بالنسبة لحسابات الطرف الثالث، تكون قيمة `method` هي معرّف المنصة، ويُترجم اسم المنصة في الواجهة الأمامية. و`avatar` الاختيارية هي عنوان الصورة الرمزية.
- تُرجع `loginEmail(email, password)` و`switchAccount(uid)` القيمة `[uid, name]`. تستخدم نفس الصيغة لتسجيل الدخول بكلمة مرور الهاتف والرسائل النصية وحسابات الطرف الثالث.
- تُرجع `signout(uid)` و`signoutAll()` و`forget(uid)` القيمة `ACCEPTED` (1). عند رفض العملية تُرجع `REJECTED` (0)، وعند تسجيل الدخول بحساب غير مُسجَّل تُرجع `NOT_REGISTERED` (-1). تُستثنى استثناءات الطلب مباشرةً.

## النافذة المنبثقة لتسجيل الدخول والطلب الأصلي

- تربط `authHix()` الخاصية `authDialog` بـ RPC. عند تخصيص النافذة المنبثقة، استدعِ `init(dialog)`. تُرجع كلتا الطريقتين دالة فكّ التسجيل.
- تُرجع `dialog()` القيمة `[result, close]`. عند نجاح تسجيل الدخول، يُرجع `await result` القيمة `[uid, name]`، وعند الإغلاق يُرجع `false`. تُغلق `close()` الواجهة فقط، بينما تستمر عملية تسجيل الدخول المُرسلة في التنفيذ.
- عند استلام `NeedSignin`، تشارك الطلبات المتزامنة نافذة منبثقة واحدة. تظلّ كل طلبات في حالتها الأصلية الفاشلة، وبعد نجاح تسجيل الدخول يقرر منطق العمل ما إذا كانت ستُعاد المحاولة. لا تظهر النافذة المنبثقة إذا لم تُهيَّأ إدارة الحسابات.
- عند تبديل الموقع، استدعِ `offDialog()` لإغلاق النافذة المنبثقة وفكّ تسجيل الربط، ثم استدعِ `offEmail()` و`offAccounts()` و`offRpc()` لتحرير الإعدادات الأخرى.
