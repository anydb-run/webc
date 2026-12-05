# @webc.site/i18n

የቬብ እና [Lynx](https://lynxjs.org/) ሁለቱንም የሚያሻጋ ቀላል ብዙ-ቋንቋ የጊዜ-ኪዜ ሁነታ አስተዳደር እና በፍላጎት መጫኛ።

በ `globalThis[Symbol.for('webc:i18n')]` በመጠቀም ቅጽ የሚወስን ሁነታ አገልግሎት መስመር በማካፈል፣ ብዙ ኦንላይን የተጫኑ ክፍሎች ወይም ተቀላቋይ መጫዊ ኣቅርቦቶች በአሁናዊው ጫፍ ላይ ቋንቋ ለውጥ በቅጽነት እንዲጣበቁ ለማድረግ፣ እንዲሁም በ `BroadcastChannel` ወደ አንድ አገዳ ምንጭ ሌሎች ጫፎች እንዲመሳሰሉ ማድረግ።

## መጠቀም

ምሳሌው ከ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js) የመጣ፦

```js
import {
  LANG,
  i18nReg,
  i18nReset,
  langConf,
  langSet,
  onLang
} from '@webc.site/i18n'

const PACKS = {
    zh: [['በአክብሮት መግቢያ', ['ሰላም፣', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// የሚቀበሉ ቋንታዎችን፣ መጀመሪያ ሆነ ሰርዝ፣ እና ተጣጣፊ ቋንቋ ፓኬጅ መጫኛ አሃድ ማስጀመር
langConf({
  lang_li: ['zh', 'en'],
  lang: 'zh',
  prod_load: async (code) => PACKS[code]
})

const unWatch = onLang((code) => console.log('lang:', code)),
  unComp = i18nReg(0, ([title, greet]) => {
    console.log(LANG, '->', title, '|', greet('WebC'))
  })

await tick()
// ቋንቋ ሲቀየር ዓላማ ቋንቋ ፓኬጅ በራስ-ራስ ይሠባል እና የተነቃ ክፍል ተመላሽ እንደገና ይሠራል
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## መገባደጃ

### የሁነታ ተለዋዋጭዎች

- `LANG`፦ የሚያንብብ አይደለም የተላቀቀ የአሁን ትክክለኛ ቋንቋ ኮድ
- `LANG_LI`፦ የሚያንብብ አይደለም በቅንጥብት ውስጥ ያሉ ሁሉንም ተጠቃም ቋንታዎች ዝርዝር

### langConf

`langConf(opts)` የጊዜ-ኪዜ ቅንጥብት መጀመር ወይም ማድሳት፣ ስም ያለው ቅንጥብት ኦብጀክት ይቀበላል፦

- `lang_li`፦ ተጠቃም የቋንቋ ኮዶች ማዕቀን
- `lang`፦ በግዴታ የተወሰነ መጀመሪያ ቋንቋ፤ ሲቀነስ በቅድሚያ ከ `localStorage.L`፣ ከ `lang_li[0]` ወይም `'zh'` ይመለሳል
- `from_lang`፦ መመለሻ ምንጭ ቋንቋ ኮድ
- `lang_map`፦ የቋንቋ ኮድ ወደ ፋሪያ ቋንቋ ፓኬጅ አድራሻ ማገናኛ ኦብጀክት
- `base`፦ የፋሪያ ፓኬጅ አንጻዊ መንገድ ቅደሚያ፣ በግድ ሆኖ `'/'`
- `dev_base`፦ በቅሳት ነገር ሆኖ በክፍል መሠረት ማስታወቅ መንገድ ቅደሚያ፣ በግድ ሆኖ `'/_i18n/'`
- `prod_load` / `dev_load`፦ የተፈጠረ ተጣጣፊ መጫኛ አሃድ፣ በጥራት መገናኛ ወይም ማሳያ ሙከራ ለመጠቀም ተስማሚ

### langSet

`langSet(code)` የአሁን ቋንቋ መቀየር፣ የቦታ ማከማቻ ማድሳት እና በ `BroadcastChannel('webc:lang')` ወደ አንድ አገዳ ምንጭ ሌሎች ጫፎች ማገናኘት፣ ከዚያም ሁሉንም ወላጆች ማስተዋወቅ።

### onLang

`onLang(fn)` የጠቅላል ቋንቋ ለውጥ ተመላሽ ማስጀመር፤ ሆኖም `LANG` ተጀምሯል ከሆነ ወዲያውኑ ለአንድ ጊዜ ይሠራል፣ እንዲሁም የማፈደጊያ ፈንክሽን ይመልሳል።

### $i18n

የማስረጃ ጊዜ ቦታ ምልክት ፈንክሽን። ከ [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) ያልተቀየረ በጊዜ-ኪዜ በቀጥታ ሲጠበቅ ገጭት ይፈልጣል።

### የማስረጃ ውጤት የጊዜ-ኪዜ መገባደጃ

ከታች ያሉት ፈንክሽኖች በማስረጃ መሣሪያ ወይም ገዳብ ክፍል ማጪ በራስ-ራስ ይፈጠራሉ፦

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`፦ ገዳብ ማስፋፊያ እና ኦንላይን URL ክፍሎች ለሆነ የራስ-ራስ ማጭ በፍላጎት መጫኛ፤ `langConf` በግልጽ ሲጠበቅ ከሆነ በቅድሚያ ከ `localStorage.L`፣ `navigator.language` እና `from_lang` መጀመሪያ ቋንቋ ይፈለጋል፣ በ `new URL(base_rel + lang + '.js', meta_url)` ቋንቋ ፓኬጅ ይሠባል እና ይቀማማል
- `i18nReg(comp_id, apply)`፦ ፋሪያ ሙሉ ፓኬጅ ሞዴል ክፍል IDን ማስፈጽመ፣ ሙሉ ፓኬጅ ሲሳጥ በ `bundle_li[comp_id]` `apply` ይጠይቃል፣ በጥያቄ ቁጥር ተገጃጃዎችን ለመከላከል
- `i18nDev(comp_key, apply)`፦ በቅሳት ሞዴል በ `comp_key` ተጠቃሚ ክፍል ቃላት ይሠባል፣ እና የቁጥር ቅጽ መስቀል
- `i18nDevDrop(comp_key)`፦ በቅሳት ሞዴል ክፍል ቁጥር ብዜትን መጨመር፣ የቁጥር መቀመጫን ማጽፋት እና ወዲያውኑ የአሁን ቃላትን እንደገና ማስታወቅ
- `devUrl(comp_key, code)`፦ `?v=` ማጽፊያ መለያ ያላት የቅሳት ፓኬጅ ጥያቄ URLን ማስላት
- `i18nApply(code, bundle_li)`፦ Lynx ዋና ጥሩፍ ከደራጃኛ ያመጣውን መረጃ ከተቀበለ በፋሪያ መቀመጫ ውስጥ ማስገባት እና ቋንቋን ማስፈጽም
- `i18nReset()`፦ የጊዜ-ኪዜ መቀመጫን መግጋጋት፣ `BroadcastChannel` ማጥፋት እና የምልክትና ቅንጥብት ሁነታን ማጽፋት፣ ለገዳብ ሙከራ ክፍያ መጠቀም

### tplBind

ከ `@webc.site/i18n/tpl.js` ይመጣል፦

- `tplBind(entry_li)`፦ Lynx ቅጽል ቅጽል ማዕቀን (ተጠቃሚ ቁጥር የመጀመሪያ መለያ ማገባደግን ይወክላል፣ ስብዝብ ነጻ ማዕቀን `[idx]` HTML ማጽፋት ማገባደግን ይወክላል) ወደ ጠቋሚ ግላጭ ወይም ዘመዋዋ ፈንክሽን ማስፈጽም።
