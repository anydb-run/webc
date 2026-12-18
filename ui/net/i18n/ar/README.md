# إعدادات الشبكة والواجهات العامة

وحدة إعدادات عامة خفيفة وأدوات إرسال طلبات مبنية على `@i18n.site/icode/hix/net.js`، من دون تعديل `globalThis.fetch`.

- `netConf(opt_li)`: تهيئة بادئة API العامة وطبقة النقل ومعالج رمز التحقق ودالة استدعاء الخطأ وفقًا لقائمة على هيئة صفوف `[ثابت المفتاح, القيمة]`
- `apiUrl(path)`: تلحق المسار النسبي ببادئة `NET_API` العامة (`CONF[NET_BASE]`)، وتُرجع العناوين المطلقة كما هي
- `fReq` / `fTxt` / `fJson` / `fBin`: تُرسل بيانات الاعتماد افتراضيًا وتُرفق تلقائيًا رأس اللغة الحالي `accept-language` من `@webc.site/i18n`، وتُفعّل `NET_ON_ERR` تلقائيًا عند حدوث خطأ شبكي أو حالة غير ناجحة
- `fRaw(url, init)`: تلحق `apiUrl` وترسل بيانات الاعتماد مع `accept-language` ثم تُرجع `[status, Uint8Array]` لاستخدامها في مكونات التفاعل الثنائي التي تحتاج إلى تمييز أكواد الحالة بنفسها
- `optPick(opt_li, key)`: تقرأ عنصر الإعداد من قائمة `[[المفتاح, القيمة], ...]` وفقًا لترتيب الكتابة اللاحقة

## ثوابت عناصر الإعداد

- `NET_API`: البادئة الرئيسية لواجهة API، تُكتب باستخدام `set(NET_BASE, val)`
- `NET_FETCH`: دالة نقل مخصصة `(url, init) => Promise<Response>`، وعند تمرير `null` تعود إلى `fetch` الأصلية
- `NET_ON_CAPTCHA`: دالة معالجة رمز التحقق المسجلة في `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: استدعاء الخطأ العام `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// تهيئة بادئة الواجهة العامة ونافذة رمز التحقق المنبثقة وإشعارات الخطأ
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
