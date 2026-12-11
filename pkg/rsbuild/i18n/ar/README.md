# @webc.site/rsbuild

إضافة تجميع وفاحص أنماط ومولّد تمهيد عام مخصّص لـ webc من [Rsbuild](https://rsbuild.dev/).

تتولى ربط تجميع Stylus وفحص قيود الأنماط بين المكونات، وإعادة صياغة ماكرو `$i18n` وفق حدود المكونات/العروض، وتوفير حزم لغوية عند الطلب وواجهة تحديث ساخن عبر SSE في بيئة التطوير، فضلًا عن إنشاء خرائط مسارات وقت التشغيل وكود التمهيد.

## الاستخدام

مثال من [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// إنشاء إعدادات تتضمن إضافات تجميع WebC Stylus و$i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// التحقق من قواعد أنماط المكونات (يُمنع @import بين مكونات في _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## الواجهة

### rsbuildConf

`rsbuildConf(opts)` يُنشئ كائن إعدادات Rsbuild كاملًا:

- الخيارات العامة: `cwd`، `entry`، `out_dir` (الافتراضي `'dist'`)، `from_lang`، `is_prod`، `manifest`، `demo_manifest`، `define`، `extra_plugins`، `extra_alias`
- خيارات الإخراج والصفحات: `html_template`، `asset_prefix`، `clean_dist`، `disable_html`، `emit_manifest`

### pluginWebc

تُصدَّر الدالة `pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` ومسار تدفق الأحداث `I18N_WATCH_PATH`（`'/_i18n_watch'`）والدالتان المساعدتان `compDirFind` و`devLangLoad` من نقطة الدخول الافتراضية:

- تنفيذ `stylCheck` قبل تحويل `.styl`
- عند تحويل وحدات `.js` تحتوي على `$i18n`، يُحدَّد أقرب مسار `i18n/<from_lang>/_.nt` صعودًا في شجرة الدلائل (مع الاقتطاع تلقائيًا عند حدود دليل `demo/` لمنع استخدام ملفات العرض لمصطلحات المكوّن الأصلي خارج نطاقها).
- في وضع الإنتاج تُجمَّع مصطلحات الحزمة الرئيسية عبر `manifest` وتُحوَّل إلى `i18nReg`، ومصطلحات حزم العرض عبر `demo_manifest` وتُحوَّل إلى `i18nComp`؛ ويضمّ خادم التطوير داخليًا واجهة تجميع عند الطلب `/_i18n/<comp_key>/<lang>.js` ودفعات SSE عند مراقبة ملفات `.nt`

### boot وruntimeMapBuild

يتم الاستيراد من `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：تحليل المسار الحقيقي لـ `@webc.site/i18n` ومحقن CSS المدمج، مع إرجاع `alias` الخاص بـ Rsbuild و`dl_map` اللازم لبناء `dl` بشكل متزامن
- `i18nBootCode(opts)`: تولّد كود تمهيد مشترك لـ `langConf` ومراقبة التطوير عبر `/_i18n_watch`

### stylCheck وstylCompile

يُستورد من `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: يفحص جميع الملفات المنتهية بـ`/_.styl` بحثاً عن قواعد `@import`، وعند العثور على مرجع بين مكونات يُرمى خطأ مُهيكَل مع تنبيه بالاستيراد في `_.js`
- `stylCompile(code, file_path, compress = false)`: يُنفَّذ `stylCheck` أولاً ثم يُجمَّع إلى نص CSS خالص باستخدام [Stylus](https://stylus-lang.com/)
