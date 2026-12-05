# @webc.site/rsbuild

مجموعة إضافات ووسائط خادم تطوير تُوحّد بناء الوب و[Lynx](https://lynxjs.org/) المزدوج عبر [Rsbuild](https://rsbuild.dev/).

تتولى تركيب تجميع Stylus وفحص قيود الأنماط بين المكونات، والإصلاح الفوري لمعمّلة `$i18n`، وتوفير واجهة طلب حزم اللغات في طور التطوير مع التحديث الفوري عند تغيير الملفات، وواجهة فهرس موارد موقع عرض المكونات.

## الاستخدام

مثال من [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// توليد إعداد Rsbuild للويب مع وسيط تطوير موقع العرض
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // توليد إعداد Rsbuild للينكس مع قناة إعادة تحميل SSE
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// التحقق من قواعد أنماط المكونات (يُمنع @import بين مكونات في _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## الواجهة

### rsbuildConf

`await rsbuildConf(opts)` يولّد كائن إعداد Rsbuild كامل:

- خيارات عامة: `cwd`، `target` (`'web'` أو `'lynx'`)، `entry`، `out_dir` (الافتراضي `'dist'`)، `from_lang`، `is_prod`، `manifest`، `define`، `extra_plugins`، `extra_alias`
- خيارات خاصة بالويب: `html_template`، `dist_root`، `asset_prefix`، `clean_dist`
- عند تحديد `target: 'lynx'` يُحمَّل [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) وتُعاد توجيهات `@webc.site/web` و`clip.js` و`scroll.js` تلقائياً إلى المطابقة في [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) مع تكوين استراتيجية تفكيك الحزم `all-in-one`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` ومسار تدفق الأحداث الدائم `I18N_WATCH_PATH` (`'/_i18n_watch'`) مُصدَّران من نقطة الدخول الافتراضية:

- تنفيذ `stylCheck` قبل تحويل `.styl`
- عند تحويل وحدة `.js` تحتوي `$i18n`، يُحدَّد موقع `i18n/<from_lang>/_.nt` الخاص بالمكوّن صعوداً ويُستدعى `i18nTransform`
- يحتوي خادم التطوير على واجهة تجميع عند الطلب `/_i18n/<comp_key>/<lang>.js` ودفع SSE لمراقبة ملفات `.nt`

### stylCheck وstylCompile

يُستورد من `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: يفحص جميع الملفات المنتهية بـ`/_.styl` بحثاً عن قواعد `@import`، وعند العثور على مرجع بين مكونات يُرمى خطأ مُهيكَل مع تنبيه بالاستيراد في `_.js`
- `stylCompile(code, file_path, compress = false)`: يُنفَّذ `stylCheck` أولاً ثم يُجمَّع إلى نص CSS خالص باستخدام [Stylus](https://stylus-lang.com/)

### pluginLynxReload وlanIpFind

يُستورد من `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: يسجّل نقطة نهاية SSE `RELOAD_PATH` (`'/_webc_reload'`)، وبعد كل تجميع تَداخلي خالٍ من الأخطاء للينكس يُدفع `data: reload` إلى العميل المضيف
- `lanIpFind()`: يعيد أول عنوان IPv4 في الشبكة المحلية غير الحلقي على هذا الجهاز، ليمسح جهاز الجوال رمز QR أو يُدخِل عنوان التصحيح

### أدوات موقع العرض والإضافات

يُستورد من `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: في وضع تطوير موقع العرض يعترض `/ls/<lang>.json` و`/doc/<Comp>/<lang>.md` ويعيد ديناميكياً قائمة المكونات والتوثيق
- تصديرات مساعدة: `DEFAULT_SITE`، `siteCompScan`، `siteLangScan`، `docRead`، `briefFromMd`، `lsBuild`، `catalogCodeGen`
