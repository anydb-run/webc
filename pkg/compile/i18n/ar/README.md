# @webc.site/compile

مكتبة أدوات للترجمة في مرحلة البناء للواجهة الأمامية، تعتمد على [oxc-parser](https://www.npmjs.com/package/oxc-parser) و[magic-string](https://www.npmjs.com/package/magic-string).

تنجز ثلاث مهام ترجمة أساسية: إعادة كتابة استدعاءات `$i18n` داخل المكونات، والتحقق من مدخلات الترجمة بصيغة `.nt` وتعبئتها في حزم لغوية مضغوطة، ومسح تبعيات الحزم النسبية وحزم الطرف الثالث في الكود المصدري.

## الاستخدام

العرض التوضيحي مأخوذ من [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

```js
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nTransform } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/deps.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

const SRC =
  "import { $i18n } from '@webc.site/i18n'\n" +
  "import { $txt } from '../dom/_.js'\n" +
  "import helper from './helper.js'\n\n" +
  'export default (el, name) =>\n' +
  '  $i18n((hello) => {\n' +
  '    $txt(el, hello(name) + helper())\n' +
  '  })\n'

// تحويل دوال استدعاء $i18n إلى وصول بمؤشرات مصفوفة في بيئة الإنتاج، وإنشاء خريطة المصدر
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// استخراج مسارات الوحدات النسبية وأسماء حزم npm التابعة لجهات خارجية من الكود المصدري
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// التحقق من حزمة لغة Web ESM وتجميعها
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: مرحبًا، $[name]\n'
  )
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/en/_.nt'),
    'hello: Hello, $[name]\n'
  )

  await checkNt({ dir_li: ['ui'], cwd: work_dir, from_lang: 'zh' })
  const web_res = await compileNt({
    dir_li: ['ui'],
    cwd: work_dir,
    from_lang: 'zh'
  })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
} finally {
  rmSync(work_dir, { recursive: true, force: true })
}
```

## الواجهة البرمجية

### i18nTransform

تُصدَّر من نقطة الدخول الافتراضية لـ `@webc.site/compile`، وتكون بصيغة `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- تستبدل استيراد واستدعاءات `$i18n` القادمة من `@webc.site/i18n` بـ `i18nReg` (في وضع الإنتاج) أو `i18nDev` (في وضع التطوير)
- تتحقق من أن دالة الاستدعاء يجب أن تكون دالة سهم وأن جميع معاملات الشكل تكون معرفات صرفة، وتعيد كتابة مراجع المعاملات غير المحجوبة بأمان ضمن سلسلة النطاق (تدعم توسيع خصائص الكائن المختصرة مثل `{ hello }` -> `{ hello: _l[0] }`)
- تُرجع `{ code, map, changed }`؛ وإذا لم تتضمن العملية `$i18n`، تُرجع `changed: false` كما هي

### تحويل وتعبئة المكونات المستقلة

تُصدَّر أيضًا من نقطة الدخول الافتراضية لـ `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: تعيد كتابة `$i18n(...)` إلى استدعاء وقت تشغيل مستقل بصيغة ESM هو `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: تعيد صياغة استيراد `cssLoad` والاستيراد النسبي `../` في ناتج الخطوة الأولى ليتوافق مع هيكل الدليل الجذر للنشر، وتُدرج CSS مضغوطة ومراجع `./svg/<hash>.js` موحدة، مع إعادة توجيه `./i18n/<comp>/`

### قراءة الأدوات والإصدارات

تُستورد من `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: توحّد المسارات وتحوّلها إلى مسارات POSIX باستخدام الشرطة المائلة للأمام
- `realDir(path_str)`: تُعيد مسار الدليل الحقيقي بعد تحليل الروابط الرمزية وتوحيد المسار
- `isDir(path_str)`: تتحقق مما إذا كان المسار موجودًا ويمثل دليلًا
- `sha(input, len = 12, enc = 'base64url')`: حساب ملخّص SHA-256 المقتطع
- `csvSplit(li)`: تقسيم قائمة المعاملات المفصولة بفواصل وإزالة التكرار والقيم الفارغة
- `pkgVerRead(dir, fallback = '0.1.0')`: قراءة رقم إصدار `package.json` في الدليل المستهدف

### compileNt

تُستورد من `@webc.site/compile/nt.js`، وتقوم بمسح مدخلات `i18n/<اللغة>/_.nt` في الدليل المحدد، وتُترجم إلى حزم لغوية باستخدام [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) و[@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- تقبل الإعدادات `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- تُصدَّر افتراضيًا مصفوفة ESM ووحدات دوال السهم، مع تضمين تحويل مبسّط لرموز HTML عند الحاجة؛ ويسجّل كل عنصر في `manifest` قيمة `lang_li` أيضًا
- في وضع التطوير أو `demo_only`، تُصدَّر حزم المكونات/العرض المستقلة بصيغة `<comp_key>/<lang>.js`؛ أما في وضع الإنتاج فتُجمَّع المكونات الرئيسية حسب اللغة ويُستخدَم أول 12 حرفًا من SHA-256 بصيغة base64url كاسم للملف، مع ملء المدخلات المفقودة تلقائيًا من اللغة المصدر وتسجيلها في `diag_li`
- تُرجع `{ manifest, asset_li, diag_li }`

### checkNt

تُستورد من `@webc.site/compile/nt.js`، وتنفّذ فحصًا مسبقًا للبنية الثابتة والصياغة:

- تقبل الإعدادات `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- تفرض وجود ملف `_.nt` واحد فقط في دليل كل لغة، وأن تتوافق أسماء المفاتيح مع مواصفات المعرفات، وأن تقتصر القيم على النصوص أو مصفوفات النصوص، كما تتحقق من صحة مواضع متغيرات [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### فحص التبعيات والتحقّق منها

استيراد من `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`: تحليل عبارات `import` الثابتة و`import()` الديناميكية المُعرَّفة كنصوص حرفية، وإرجاع `{ rel_li, pkg_li }` مع إزالة التكرار تلقائيًا وتصفية بروتوكولات `node:` و`bun:` المدمجة
- `bareImportFind(out_dir, skip_name = '')`: فحص ملفات `.js` الناتجة عن البناء بشكل تكراري، وإرجاع أول `[rel, pkg_li]` لا يزال يحتوي على استيراد حزم npm غير مؤهّلة (وإرجاع `null` عند إزالة جميعها)

### رموز الخطأ والثوابت

تُستورد من `@webc.site/compile/const.js`:

- رموز الخطأ الرقمية: `ERR_NT_NESTED` (1)، `ERR_NT_KEY` (2)، `ERR_NT_VAR` (3)، `ERR_MACRO_ARG` (4)، `ERR_KEY_MISSING` (5)، `ERR_NT_MULTI` (6)، `ERR_NT_EMPTY` (7)
- ثوابت الوضع: `MODE_DEV`، `MODE_PROD`، `IDENT_RE`
