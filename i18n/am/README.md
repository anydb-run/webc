# webc

በ Web እና Lynx ሁለቱ ላይ ያሻጋገሉ ፍሬምወርክ-ነፃ ፈንክሽናል ኮምፖነንት ሥርዓት እና መገንባቢያ መሣሪያ ሰንሰለት።

እያንዳንዱ ኮምፖነንት በገደፍ ክፍል ውስጥ ምንጭ ኮድ፣ ስታይሎች፣ ብዙ-ቋንታ ቃላት እና ፒርቪው መግቢያ ይይዛል፤ መገንባቢያ ደረጃ ዜሮ npm ቁልፎች ያላቸው፣ በቀጥታ ማቅረጽ/መቀየር ወይም በመስመር ላይ URL `import` ባቻ የመፍጠር የባህላዊ ESM ውጤት ይደግፋል።

በ [oxc-parser](https://www.npmjs.com/package/oxc-parser) ላይ የተመሠረተ፣ በማጥመቅ ጊዜ `$i18n` ጥሪዎችን በአቀማታ መለዞ ክፍል ቁልፎች እንዲነቁ የቋንታ ግዛት መድረሻ ወደ ተጋላጭ መቀየራት፣ ቋንታ ሲቀየር በአካባቢው የገጽ ጽሁፍ ያሻሽል ያለ ገጽ እንዳይገጣጠማል።

በማግኘት ጊዜ በኮምፖነንት መሠረት ቃላት በፍላጎት ይጫነላል እና ሆት አፕዴት ይደግፋል፤ ገደፍ የተሰጠ ግብጽ ፓኬጅ በኮምፖነንት መሠረት ተስማሚ ቋንታ በፍላጎት ይጫነላል፤ ሙሉ ገጅ ገንባታ ደግሞ በቋንታ መሠረት ወደ ቅጽል ደንብ ፋይሎች ይዋሃዳል፣ አማርግድ ወደ ኦብጀክት ጥብቃት ማጫወት ወይም ወደ ልኬት ማጠቃለያ መጻጻት።

## መጫን

መስመር-ቃል መሣሪያ በሙሉ ማጫን (ቅድመ ሁኔታ [Bun](https://bun.sh/) መጫን ያስፈልጋል)፦

```sh
bun i -g @webc.site/cli
```

## ጥቅም

ኮምፖነንት ፍጠር፣ ንባብ ገጅ ፒርቪው አቋርጥ፣ በሁለት ደረጃ ገደፍ ኮምፖነንት ፓኬጅ ገንባ ወደ ልቆች ፕሮጀክት ቅርጽ፦

```sh
# አዲስ ኮምፖነንት ስካፎልድ ፍጠር
webc new Alert

# ሙሉ ኮምፖነንት ንባብ ገጅ ፒርቪው አቋርጥ
webc dev

# ብቁ ኮምፖነንት ትዝታ ሙከራ አቋርጥ (አማርግድ Lynx ሙከራ ፍሰት ማቋንጠር)
webc dev Copy --lynx

# የመጀመሪያ ደረጃ፦ ልማዳማች፣ ዜሮ npm ቁልፎች ያላቸው ተቀርጹ ኮምፖነንቶችን ወደ dist/dl ገንባ
webc dl

# ሁለተኛ ደረጃ፦ ከ dist/dl የመስመር-ላይ URL ግራጫ እና npm ማካባባያ ሁለት-ሴግ ፓኬጆችን ወደ dist/pub ገንባ
webc pub

# ከ CDN ወይም ልኬት ማጠቃለያ ዜሮ npm ኮምፖነንቶችን እና ቁልፎቻቸውን ወደ src/ui ቅርጽ (package.json አይቀይርም)
webc add Copy Toast -o src/ui

# ሙሉ ገጅ ምርት ማፍጠሪያዎችን እና ቅጽል-ደንብ ቋንታ ግዛቶችን ገንባ
webc build --target all
```

በብራውዘር ወይም በፊሮንት-ኢንድ ኮድ ውስጥ በመስመር-ላይ URL ካለፈ የሁለተኛ ደረጃ ገንባታ ውጤት በቀጥታ መግባት ይቻላል፦

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## ፓኬጅ ንድፈ ሃይማኔት

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli)፦ መስመር-ቃል መሣሪያ፣ ስካፎልድ፣ ሙከራ፣ ትርጉም፣ ሁለት-ደረጃ ገንባታ፣ ዜሮ npm ቅርጻት እና ሙሉ-ገጅ ፓኬጅ ሂደቶችን ያካተተ
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile)፦ `$i18n` ግራጆይ ሥርዓት ዛፍ ማጥመቂያ፣ የመግባት ቁልፎች ማፍጠሪ እና `.nt` ቋንታ ግዛት ማጥመቅ-ማረጋገጫ
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n)፦ ብዙ-ቋንታ ሁንታ አስተዳደር፣ ገደፍ ውስጣዊ ክፍል-ፓይ፣ ውስጣዊ ጠብያ ስሪት እና ሁለት-ጫፍ ሩንታይም ላደር
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild)፦ Web እና [Lynx](https://lynxjs.org/) ገንባታ ደረጃን የሚያዋሃድ [Rsbuild](https://rsbuild.dev/) ፕላጂን እና ንባብ ገጅ ማይግራድዋር
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web)፦ ብራውዘር የባህላዊ ንድፈ ሃይማኔት ሥራዎች፣ ስታይል መግባት፣ ፍጥረታ ማያያዝ፣ ክሊፕቦርድ እና ቫርቹዋል ስክሮልባር መሠረታዎች
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx)፦ በ Lynx Element PAPI ላይ የተመሠረተ ሁለት-ጫፍ ተስማሚ ንድፈ ሃይማኔት መሠረታዎች እና ርእስ/በኋላ ድርብ-ሊን ማዋሃህ
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx)፦ ማንኛውንም ሳላ ሐረግ ፈንክሽን ሬክቲቭ ባህሪ ፋሳዎች እና የተፈጥሯ ስብስባዒ መሠረታዎች

## ኮምፖነንት ማጠቃለያ

እያንዳንዱ ኮምፖነንት በ `ui/<ኮምፖነንት ስም>/` ስር ይገኛል፣ ሁሉንም ሩንታይም እና ሰነድ ምንጮች በባህላዊ ስርዓት ያቀርባል፦

- `_.js`፦ ኮምፖነንት ዋና መግቢያ፣ ምት ተግባር `(dom, ...args) => unmount` ያወጣል
- `_.styl`፦ [Stylus](https://stylus-lang.com/) ስታይሎች፣ በኮምፖነንት ሥር ክፍል ስም ክልል ስር የተጻወቱ፣ ከኮምፖነንቶች በተሻገረ `@import` የለም
- `i18n/<ቋንታ>/_.nt`፦ ብርታዊ ድምቅ ግራጆይ-ፊት ቁልፍ-ክፍል ቃላት፣ [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ትመፕሌት መተኪያን ይደግፋል
- `i18n/<ቋንታ>/README.md`፦ ኮምፖነንት ማብራሪያ ሰነድ፣ የመጀመሪያ ሥርዓተ-ቁልፍ ለክፍል ገጅ ሚዛን ስሪት ይጠቀማል
- `demo/`፦ ገደፍ ፒርቪው መግቢያ፣ ገደፍ ቅርጽ ፓኬጅ ሲገነባ በራስ-ራስ ይታልታል

## ባህላዊ ኮምፖነንቶች

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box)፦ ምስጢ እና ብዙ-መስመር መግለጫ ያላቀበተ ቆቅሮ ካርድ
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy)፦ አንድ-ክፍት ምታት ቁልፍ፣ ሁንታ ማሳያ እና በራስ-ራስ ቅርጽ ጭማሪያ
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n)፦ ውራት-ክፍት ቋንታ ማውጫ
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll)፦ ብዙ-ፕላትፎርም ባህላዊ ማራገባ ስክሮልባር ቆቅሮ
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab)፦ ሁንታ-ቀያሰሪ አማራጭ ታብ ፓነል
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast)፦ የላይ ቀጭን ማሳያ፣ በራስ-ራስ ማጥፊያ፣ ቅደም-ተከተል መተኪያ እና Esc ሲጠቅስ ውጭ ማድረስ ያረጋግጣል

## ትርጉም ደረጃ

`webc tran` ሲገደስ ወይም በገንባታ ትዕዛዝ ውስጥ `--tran` ሲገባ፣ በ [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) ሳጋ `.nt` ቃላትን እና ሰነዶችን ይተርጋል።

የማኪያ ክፍል ድምቅ `i18n.nt` ምሳሌ፦

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`፦ ትርጉም ለማፍጠር የሚታየ ክፍል ማጣሪያ
- `from`፦ ምንጭ ቋንታ ኮድ
- `to`፦ ግቤ ቋንታ ኮድ ማጠቃለያ፣ ሲቀነስ ወደ መሣሪያው ውስጣዊ ሁሉም ግቤ ቋንታዎች ይተርጋሉ

እያንዳንዱ ቀጣይ ፓኬጅ ኢንተርፊስ ማብራሪያ እና መላ መስመር-ቃል መሣሪያ ፋርም ማጠቃለያ ለተጨማሪ ዝርዝር [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) ሰነድ ይመልከቱ።
