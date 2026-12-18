# የጣያ ማጣጫ ኢንተርፌስ

የጣያ አቀራረብ፣ Markdown ጻቀቶች፣ የኮምፖነት ማሳያዎችና ህልው ጥሬ ነገሮችን ወደ ማዋቀሪያ ስታቲክ ጣያ ለማጣጠር ፈጸሟል፤ በተጨማሪም በአስፈላጊ ጊዜ የሚጫኑ ኢንተራክቲቭ አኳሚ፣ የቋንቋ ጥቅሎች፣ የጣያ ካርታና አዶዎች ያውጣል። `page`፣ `app` እና `s3` ሶስት ዘይቤዎችን ይደግፋል።

ከ `@webc.site/site` ውስጥ `init` ያስገቡ፣ የፕሮጀክት ሥሮት (root) ይያዙ። እያንዳንዱ `init(cwd)` ንጹህ ተልማ ይፍጠራል። ከአስፈላጊነቱ በስተፀረፍ `setXxx` ተጠቅመው ከኋላ `await job.build()` ይገበራል። በራሱ `site/site.nt` ይነባል፣ የማጣጫ ዘይቤ `page` ነው። ሁሉም ማስገንባቂ ዘዴዎች ገዞን ተልማ ይመልሳሉ፣ በክንፈት (chained) ይተሳሰራሉ።

## አጠቃላይ

ማሳያው ከ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js) የተወሰደ ነው፦

```js
import { init } from '@webc.site/site'

// የስታቲክ ገጽ ውጤት ለማጣጠር፣ ማተርጀመና ታሪክ ጽሕፈት አይተገብርም
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## የተልማ ዘዴዎች

### መግቢያና የማጣጫ ዘይቤ

- `init(cwd = process.cwd())` ንጹህ ማጣጫ ተልማ ይፍጠራል።
- `setConf(path)` የጣያ አቀራረብ ጻቕ ይመረጣል፣ ተቸርቻሪ ሲሆን `site/site.nt` ይነባል።
- `setSiteDir(dir)` የጣያ ፎልደር ይመረጣል፣ በራሱ `site` ነው።
- `setUiDir(dir)` የኮምፖነት ፎልደር ይመረጣል፣ ተቸርቻሪ ሲሆን ከአቀራረብ ውስጥ `ui_dir` ወይም `ui` ይጠቀማል።
- `setFromLang(lang)` የመነሻ ቋንቋ ይመረጣል፣ ተቸርቻሪ ሲሆን ከአቀራረብ ውስጥ `from` ወይም `zh` ይጠቀማል።
- `setMode(mode)` `page`፣ `app` ወይም `s3` ይመረጣል፣ በራሱ `page` ነው።
- `setOut(dir)` የውጤት ሥሮት ፎልደር ይመረጣል፣ ተቸርቻሪ ሲሆን ከአቀራረብ ውስጥ `out` ይጠቀማል፣ ሳላ ግባት ውጤት በ `<out>/<mode>` ይገኛል፣ `s3` በጨጓጓዱ ውስጥ `www` ጨምሮ ይገኛል። ማጣጫው የአሁኑ ዘይቤ የውጤት ፎልደርን ያቸራሽራል።
- `setCacheDir(dir)` የካሾ ሥሮት ፎልደር ይመረጣል፣ በራሱ `.cache/webc-site` ነው።
- `setExt(ext)` የገጽ መንገድ ማረፊያ (extension) ይገብራል፣ በራሱ ባዶ ርዢ (string) ነው፣ `app` ዘይቤ ሁሌም ማረፊያ አያጣምርም።
- `setImportmap(enable = true)` ከአቀራረብ ውስጥ ካለው የመግቢያ ምሳሌ (import mapping) ጋር መጠቀም ወይም አለመጠቀም ይቆጣጠራል፣ በራሱ ይነቃል።
- `setExtensionless(enable)` የስታቲክ ጥሬ ነገሮች ጨማሪ ማረፊያ (suffix) መተወከል ወይም አለመተወከል ይቆጣጠራል፣ ተቸርቻሪ ሲሆን ከአቀራረብ ውስጥ ያለውን ዋጋ ይጠቀማል፣ `s3` በራሱ ይተዋከላል።
- `setTran(enable)` ከማጣጫ ይህህድ ቀዳሚ የማተርጀመ ታግሊ (callback) መተግበር ወይም አለመተግበር ይቆጣጠራል፣ ተቸርቻሪ ሲሆን ከአቀራረብ ውስጥ `tran` ይጠቀማል።
- `setWriteHistory(enable = true)` የገጽ ታሪክ መጻፍ ወይም አለመጻፍ ይቆጣጠራል፣ ተጭቅ ሲሆን የሚኖሩ ታሪኮችን ብቻ ይነባል።

### ስታቲክ ጥሬ ነገሮች

- `setCdnOut(dir)` የጥሬ ነገር የውጤት ፎልደር ይገብራል።
- `setCdnPrefix(prefix)` የጥሬ ነገር አድራሻ ቅድመ-ጨሻ (prefix) ይገብራል፤ ጨረራውን በስለሽ (slash) ይሠራል።
- `setSuffix(suffix)` ተመሳሳይ ጨማሪ ማረፊያ ይመረጣል፤ `setJsSuffix`፣ `setCssSuffix`፣ `setJsonSuffix`፣ `setWoff2Suffix`፣ `setSvgSuffix`፣ `setPngSuffix` እና `setBinSuffix` ጫፍ ጥሬ ነገር ዘይቤዎችን በግሌጽነት ይቀልባሉ።
- `setEmit(emit)` የጥሬ ነገር ጽሕፈት በራስ-ሰሪነት ይገነባል፤ `emit(buf, kind, ext, hash)` የጥሬ ነገር ይዘት፣ ዘይቤ ቁጥር፣ ጨማሪ ማረፊያና ይዘት ቀለማይ (hash) ይቀበላል፣ የጥሬ ነገር ጭላ (key) ይመልሳል። ተቸርቻሪ ሲሆን ወደ ጥሬ ነገር ፎልደር ይጻፋል፣ `s3` ዘይቤ በተጨማሪ `upload(key, buf, mime)` ይጠቀማል።
- `setConcurrency(n = 16)` የጥሬ ነገር ተመሳጫ (concurrent) ጽሕፈት ብዛት ይገብራል።

### ማጠቃለል እና መልሶች

- `setPreview(enable)` በገመጋጅት ሂደት ከተጠናቀቀ በኋላ አካራዊ ማጠቃለል አገልታይ ይጀምራል።
- `setHost(host)` እና `setPort(port)` የማጠቃለሉን የማዳመጥ አድራሻ እና ፖርት ይውስኑ፤ ሲተቀረጹ ከቅንብሩ ውስጥ ያለ `preview.host` እና `preview.port` ይጠቀማሉ።
- `setTranslate(translate)` የማራጅ ተግባር ይገልጧል። ማራጅ ቢታነስ በገመጋጅት ከፊት `translate(conf)` ይጠራል።
- `setPublish(publish)` የኮምፖነት ማስገኛ ተግባር ይገልጧል። በ`page` ደረጃ `publish(conf, cacheDir, version)` ይጠራል።

## የገመጋጅት ውጤት

`await job.build()` የዚህ ገመጋጅት ማጠቃለል ይመልሳል፦

- `mode`፦ የአሁኑ የገመጋጅት ደረጃ።
- `out_dir` እና `cdn_out_dir`፦ የጣቢያው መሠረት ዳይረክቶሪ እና የስታቲክ ጥቅሎች ዳይረክቶሪ ሙሉ መጋጠሚያ።
- `comp_li`፦ በገመጋጅት ውስጥ የሚሳተፉ ኮምፖነቶች ስያሜዎች ዝርዝር።
- `lang_li`፦ የገመጋጅት ቋንቋዎች ዝርዝር።
- `route_li`፦ የገጾች ውጤት መጋጠሚያዎች ዝርዝር፣ የቋንቋ ቅድመ-ትርጉም ያልተጫነ።
- `lang_hash_li`፦ በእያንዳንዱ ቋንቋ `[i18n_hash, data_hash]` የጥቅሎች ነጠላ ዝርዝር።
- `pfx_li`፦ `[asset, data, i18n, font]` አራት ዓይነት ጥቅሎች ቅድመ-ትርጉም።
- `font_math_key`፦ እኩልዮሽ ያላቸው ገጾች የሚጠቀሙት የሂሳብ ፎንት አድራሻ፤ እኩልዮሽ ካልነበረ ባዶ ጆሚሽ ነው።
- `emit_cnt` እና `dedup_cnt`፦ የተጻወቱ እና ካልተደገፉ ጥቅሎች ቁጥር።
- `page_count`፦ የመደባጸቅ ገጾች ቁጥር፣ የቋንቋ ምስክሮች እና የሚቀይሩ ገጾች ጨርሰው ውስጥ አይገኙም።
- `any_math`፦ የሂሳብ ፎንት የሚጫኝ ገጽ ስኬ ሆኖ መገኘቱ።
- `favicon_generated`፦ በዚህ ገመጋጅት የጣቢያ አመልክታይ እንደገና መፈጠሩ።
- ማጠቃለል ቢታነስ ተጨማሪ `url` እና `server` ይመልሳል፤ አገልታዩን ለመዝጋት `server.stop()` ይጠቀሙ።

## የጣቢያ ቅንብር

ዋናው ቅንብር ከ`site/site.nt` ይመጣል። መሠረታዊ መስኮች፦

```nt
url: https://webc.site
name: WebC
author: WebC
from: zh
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

math:
  font: https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/
  ext_blank: true

favicon:
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` የጣቢያው መሠረት አድራሻ ነው፣ `name` እና `author` ገጽ ማጠቃለል መረጃ ይጠቀማሉ።
- `from`፣ `out`፣ `ui_dir`፣ `ext` የገመጋጅት ዋና ዋና እሴቶችን ይሰጣሉ፣ በተግባር ዘዴ ሊቀየሩ ይችላሉ።
- `pug`፣ `view`፣ `i18n`፣ `entry`፣ `history`፣ `public` ከጣቢያ ዳይረክቶሪ ወይም ከፕሮጀክት መሠረት ዳይረክቶሪ ወደፊት ቦታዎች ናቸው።
- `doc_comp` የማርክዳውን ሰነድ የሚጠቀመውን ኮምፖነት ይመንጫል፤ ዋናው `Code`፣ `H1`፣ `Md`፣ `O` ናቸው።
- `css` የጠቅላላ ስታይል ሰሌታዎች ዝርዝር ነው፣ `app` ደረጃ ይሰዎት።
- `math.font` ቀመሮች ያላቸው ገጾች ሲጫኑ የሚጫኑት የፎንት ስታይሸት ነው፤ `md` የመርጃ ማያያዣዎችን፣ መጻጻፊያን፣ የምስሎች መሰረት አድራሻዎችን እንዲሁም ውጭ ማያያዣዎች በአዲስ መስኮት የሚከፈቱ መሆናቸውን ይቆጣጠራል።
- `favicon` የጣቢያ አህዝብ ምንጭ ፋይልን፣ ራስዓይን ቀለምን፣ መስፈሪያን፣ ስምን እና የዋና ቀለምን ይቆጣጠራል፤ `app` ሁነት አህዝቦችን አይፈጥርም።
- `preview.host` እና `preview.port` የማስተዋወቂያ አገልግሎት ሥርጭት ዋጋዎች ናቸው።
- `not_found.view` የ404 ገጽ ሪአይን ይገልጻል፤ ሲተደበቅ `pug/404.pug` ያለውን ይገምግማል።

### የግባት ግጥምታ እና ማሰራጫ

`page`፣ `app`፣ `s3` ክፍሎች በቀጥታ ለተመጣጣኙ ሁነት ግጥምታን ይተካሉ። `publish` የሚገልጸው JS ሞዱል በሥርጭት `{ page, app, s3 }` ነገርን ያውጣል፣ ይህም ከተመጣጣኙ የግባት ግጥምታ ጋር ይቀላቀላል።

- `prefix` የማይቀያየሩ ግብዣዎችን አድራሻ ቅድመ-ቃልን ይቀውራል፤ `page` በሥርጭት `/a/` ነው፤ `s3` ከጣቢያው ጋር የሚለያየ ምንጭ ያለውን አድራሻ መቀመጥ አለበት።
- `cdn_out` የማይቀያየሩ ግብዣዎችን የማውጫ ዶሪን ይቀውራል፤ `suffix` የግብዣ ማብረሪያን ይቀውራል፤ `ext` የገጽ መንገድ ማጣፋጭን ይቀውራል።
- `extensionless` የግብዣ ማብረሪያ መተደበቅን ይቆጣጠራል።
- `importmap` የውጭ ገዳቦችን ማገናኛ ይቀውራል። ስምና አድራሻ በ `/` መጨረስ አለባቸው፣ ወይም ሁለቱም በ `/` አይጨረሱም። `app` ሁነት ሁሉንም ገዳቦች ቀድሞ መድገፍ አለበት፣ የማስገባት ማገናኛ አይጠብቅም።
- `s3.upload` የግብዣ ጠቅላን፣ ይዘትን እና MIME አይነትን ይቀበላል፣ ለማይቀያየሩ ግብዣዎችን ለማስገባት ይጠቀማል። ሲተደበቅ ወደ ግራ ትርጉም ዶሪ ብቻ ይጽፋል።

### ማህደር እና መንገድ

`nav` የማህደር ነገሮችን ያነግራል፤ እያንዳንዱ ነገር `key`፣ `href` እና ምርጥ `match` ይቀራረባል። `key` ለትርጉም ጠቅላ ይዛመዳል፣ `href` የግብ ገጽ የማውጫ መንገድ ነው፣ `match` አሁን ያለው ነገር ራራ/ጭራ መሆንን ይወስናል።

`route` የገጽ ምንጭን እና ማውጫን ያነግራል፤ የእያንዳንዱ ነገር መስኮች እንደሚከተለው ናቸው፦

- `src`፦ የምንጭ ፋይል ቅጽ፣ `{lang}`፣ `{name}` እና `{path}` ይቀበላል። ሲተደበቅ ማውጫ ብቻ ያለው ገጽ ሆኖ ይቆጠራል።
- `out`፦ የማውጫ መንገድ ቅጽ፣ ከ `src` ጋር ተመሳሳይ ሕቆዎችን መጠቀም ይቻላል።
- `view`፦ የምስል ሪአይ ስም፣ በሥርጭት `doc` ነው።
- `ignore`፦ የሚተደበቁ ፋይል ስሞች ወይም ዋስጥ መንገዶች ዝርዝር።
- `rss`፦ `true` ሲሆን በሥርጭት RSS ይጨምራል፤ የስታዮ ስምንም መጻጠፍ ይቻላል።
- `back`፦ የመመለሻ ግብ፣ `out`፣ የትርጉም ጠቅላ `label` እና `mode` (`all` ወይም `mob`) ይቀራረባል።
- `href_base`፣ `dir_base`፣ `img_base`፦ የመርጃ ማያያዣዎችን፣ መጻጻፊያን እና የምስሎች መሰረት አድራሻዎችን ይተካሉ።
- `ext_blank`፦ ውጭ ማያያዣዎች በአዲስ መስኮት መከፈታቸውን ይተካል።

በፍሮንትመተር ውስጥ `publish: false` ያላቸው ማርክዳውን ገጾች ይተደበቃሉ። ገጾች በማውጫ መንገድ በዝርዝር ይለጥፋሉ፤ ለተመሳሳይ ማውጫ የመጀመሪያ ሚስጥ ምንጭ ብቻ ይቀራል።

## ክፍት ፋይሎች

የፕሮጀክት ሥር ዶሪ `public/` የድህረ-ገጽ ሥር መንገድን ይወክላል። በማሻገር ጊዜ Rsbuild ፋይሎችን በቀጥታ ይሰጣል፤ `page` እና `s3` ሲገነባ ወደ የጣቢያ ሥር ዶሪ ይቀዳሉ። ኦፍላይን `app` እነዚህን ፋይሎች አያካትትም።

- የጣቢያ አህዝቦች በሥርጭት ከ `site/logo.svg` ይነቃሉ፤ `favicon.src` ከጣቢያ ግጥምታ ፋይል ጋር የሚገጥም መንገድ መገልጥ ይቻላል። ሲገነባ ምንጭ ፋይሉ እንደ አለው ወደ `public/favicon.svg` ይቀዳል፣ እንዲሁም `favicon.ico`፣ PNG እና የመተግበሪያ ማስገንኣል ይፈጠራሉ። ውሃ ሕቁብ/ታብ አህዝብን ከ `/favicon.ico` ይነቃል።
- የማሻገር አገልጋይ የአህዝብ ምንጭ ፋይልን ይጠብቃል። ሲቀመጥ አህዝቦች በራስ-ሰር ዳግም ይፈጠራሉ እና ገጹ ማደንጋገም ይገልጣል። SVG በጊዜኛ አይታሰብ ሲሆን ቀድሞ ያለው የአህዝብ ጥቅላ ይቆያል፤ ከተጠባበቀ በኋላ ማደናገጫ ይቀጥላል።
- የመተግበሪያ ማስገንኣል ለ192 እና 512 ፒክሴሎች በተቃራኒ ጋራ አህዝብ እና ማቆሚያ/መቆራጭ አህዝብ ይሰጣል። ማቆሚያ አህዝቦችና Apple ትቃጻ አህዝቦች `favicon.bg`ን ራስዓይን ቀለም ለመጠቀም ይጠቀማሉ። `favicon.pad` በ64 መለኪያ ጋንባ ላይ አንድ ጎን መስፈሪያን ይገልጻል፣ ሥርጭት 12 ነው። ማቆሚያ አህዝቦች ቢቆረ 14 መስፈሪያ ሊኖራቸው ይገባል፣ የአራት ፈርቆች ሥላ ኮርኖችም በ[ሉል ደህንነት ስፋት](https://www.w3.org/TR/appmanifest/#icon-masks) ውስጥ እንዲሆኑ ያረጋግጣል።
- የአህዝብ ምንጭ ፋይሎችን፣ የጣቢያ ግጥምታን እና በእጅ የተጠበቁ ክፍት ፋይሎችን ያስገቡ። በ `public/` ውስጥ በራስ-ሰር የተፈጠሩ አህዝቦች እና የመተግበሪያ ማስገንኣሎች ማስገባት አያስፈልጋቸውም፤ ፋይል ስሞች በፕሮጀክት ሥር ዶሪ ያለው `.gitignore` ውስጥ ተመዝግበው አሉ።
- በመጀመሪያ መነሻ ጊዜ ያልተገኘ `robots.txt` ይፈጠራል፤ ከዚያ በኋላ በእጅ የተሻሻሉ ማስተካከሎች ይቆያሉ። ዴቦመይን ሲቀየር ውስጥ ያለውን የድህረ-ገጽ ካርታ አድራሻ በቅድሚያ ይጠብቁ።
- የዴቦመይን ማረጋገጫ ፋይሎችን በ `public/` ውስጥ ማስቀመጥ ይቻላል። የድህረ-ገጽ ካርታ እና RSS በመንገዶች መሰረት ይፈጠራሉ፣ በእጅ ማስተዳደር አያስፈልግም።

## ረጋ ማውጫዎች

በመንገድ በመገባት ጊዜ እንደተከተሉ የግንባታ ረጋ መገባቦችም ይገልጻሉ፦

- `@webc.site/site/conf.js` ላይ ያለው `confLoad(options)`፦ ፋሌሜትሮች `cwd`፣ `conf`፣ `site_dir`፣ `ui_dir`፣ `from_lang`፣ `out`፣ `ext`፣ `cdn_out`፣ `cdn_prefix`፣ `suffix`፣ `mode`፣ `extensionless`፣ `importmap`ን ይገኛሉ፤ የተመዘገበ የጣቢያ ግጥምታን ይመልሳል።
- `@webc.site/site/dev.js` በሥርጭት የማሻገር አገልጋይ የመነሻ ፈንክሽን ያውጣል፤ ፋሌሜትሮች `cwd`፣ `conf`፣ `site_dir`፣ `ui_dir`፣ `from_lang`፣ `ext`፣ `cache_dir`፣ `port`፣ `host`ን ይገኛሉ።
- `@webc.site/site/route.js` ላይ ያለው `routeScan(conf)`፦ `{ comp_li, lang_li, page_li }` ይመልሳል።
- `@webc.site/site/public.js` ላይ ያለው `publicCopy({ public_dir, out_dir, worker_file })` ክፍት ፋይሎችን ይቀዳል እና Service Workerን ይገነባል፤ `faviconWatch(conf, cache_dir, reload)` የአህዝብ ምንጭ ፋይልን ይጠብቃል።
- `@webc.site/site/history.js` ላይ ያለው `historyRead(csv_path)` የገጽ ታሪክን ይነቃል፤ `historySync(csv_path, item_li, cwd, now_iso?)` ታሪክን ይቀላቀላል እና ይጽፋል።
- [የመስመር ትእዝዝ መሣሪያ](https://www.npmjs.com/package/@webc.site/cli) የትርጉም እና የኮምፖነንት ማሰራጫ ምልሽ ወጪዎችን አስጀግጅቷል።
