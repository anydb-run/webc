# ለ hix ጥያቄዎች የመግቢያ ማረጋገጫ ኮድ ማስገባት

[hix](https://crates.io/crates/hix) የሚለው የRust የኋላ ሥርዓት [hix_captcha](https://crates.io/crates/hix_captcha)ን በማጠቀም የማረጋገጫ ኮድ ጥያቄዎችን ያስተናግዳል፣ [captcha_verify](https://crates.io/crates/captcha_verify) በመጠቀም ጥያቄዎችን ያቀርባልና ያረጋግጣል። በፊት ሥርዓቱ `webc add Captcha.hix`ን ሲሥሩ የማረጋገጫ ኮድ ክፍሉና የአውታረ መረብ ጥገኝነቶች በአንድ ጊዜ ይጫናሉ።

## በአካባቢው ማሳያ

በHix ሪፖዚቶሪው `demo` ፀረቭ ውስጥ `./build.sh`ን ያስከናውኑ፣ ከዚያም `PORT=18762 ./target/debug/hix_demo`ን ያስከዱ። በዚህ ገጽ ላይ ያለው መስተጋብራዊ ማሳያ በ`POST /captcha` እውነተኛ ጥያቄ ይወስዳል፣ የጥያቄ ምስል መጠንና የWebP መጠንም ያሳያል። ሁሉንም ነጥቦች ከሞሉ በኋላ `todo.verify`ን ይጠሩ፣ Rust ደግሞ ያረጋግጠዋል። መልሱ የተሳሳተ ከሆነ አዲስ ጥያቄ ይቀበላሉ፣ የሚከናወኑት ውሎች ደግሞ ያለመቀየር ይቆያሉ።

በአሳሹ ውስጥ ብቻ ለመሞከር ከፈለጉ፣ [Captcha](https://webc.site/zh/ui/Captcha)ን የማይገናኝ ማሳያ ይክፈቱ።

## በመላው ድረ ገጽ የሚመረጥ አደራደር

`webc add api`ን ከተከናወኑ በኋላ [init(url)](https://webc.site/zh/ui/api)ን ይጠሩ። `ui/Captcha.hix/default.js` የማረጋገጫ ኮድ መስኮትን ቀድሞ ተያይዟል። ይህ ጥያቄን የሚያቀርብ ፈንክሽን ለማደራጀት ብቻ ነው የሚያስኬደው፤ መልሱን አዳፕተሩ ወደ መጀመሪያው RPC ይመልሰዋል።

ማረጋገጫ የሚፈልጉ ጥያቄዎች በቅደም ተከተል በመስመር ይጠብቃሉ። ለአሁኑ ጥያቄ ጊዜው ሲደርስ ብቻ መስኮቱ ይከፈታልና የማረጋገጫ ኮድ ክፍሉም ይጫናል፤ በዚህ ጊዜ `Load` ይታያል። ጥያቄው ከተሰረዘ ወይም ድረ ገጹ ከተመለሰ በኋላ የማያገለግል የማረጋገጫ ኮድ አይገጠምም።

## የማረጋገጫ ኮዱን በተናጠል ማብራት

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## ጥያቄን በራስ ማስቀረብ

`ui/Captcha.hix/default.js`ን አርትዑ። `init(fetchChallenge)` ጥያቄን የሚያቀርብ ፈንክሽን ይመዘግባል፣ የመመለሻ ፈንክሽንንም ይመልሳል። መነሻው `load(signal)` `AbortSignal`ን ይቀበላል፣ `Promise<Uint8Array>`ንም ይመልሳል።

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## በብርሃን ፍሰት መምረጥ

በመነሻ ሁኔታ እያንዳንዱ ጥያቄ አንድ ዙር አለው። ክፍሉ በአገልጋይ የተመለሰውን የአኒሜሽን WebP በቀጥታ ለአሳሹ ይሰጠዋል፣ አሳሹም ሦስቱን ምልክቶች በቅደም ተከተል ያሳያል። ተጠቃሚው ሁሉንም ነጥቦች ከሞሉ በኋላ አዳፕተሩ የጥያቄውን መለያና የመጀመሪያውን ምስል መጋጠሚያዎች በመልስ ውስጥ ይመዝግባል፣ ከዚያም የአሁኑን ጥሪ ደግሞ ይሞክራል። ጥያቄው ሲቀየር የቀድሞው የአኒሜሽን ምስልና የምልክት ምስል ጊዜያዊ አድራሻዎች ይለቀቃሉ።

## ጥያቄን የማቅረብና መልስን የማስገባት ውጤቶች

- `POST /captcha` የሚሰጠው የመልስ አካል የhix ባይነሪ ጥያቄ ነው። አዳፕተሩ ይህንን በመፍታት `[seed, round_li, width, height]` ይጠውቃል ወደ [Captcha](https://webc.site/zh/ui/Captcha)። ጥያቄው ሲከሽፍስ ስህተት ይገለጣል።
- `send(answer)` የተመዘገበውን መልስ በመጠቀም መጀመሪያውን RPC ደግሞ ይሞክራል። እንደገና የማረጋገጫ ኮድ ሲያጋጥም የጥያቄውን ባይቶች ይመልሳል፤ ባዶ የባይት ስብስብ ግን ጥያቄውን እንደገና መውሰድ እንዳለብት ያመለክታል። `true` መመለሱ የማረጋገጫ ኮድ ሂደቱ እንደተጠናቀቀ ያሳያል፤ የመጀመሪያው RPC የንግድ ውጤት ወይም ስህተት ግን አሁንም በመጀመሪያው ጠሪ ይቀበላል።
- መደበኛ ወይም ፍሰታዊ ጥያቄዎች የመጀመሪያውን ፍሬም ሲቀበሉና `STATE_CAPTCHA`ን ሲያገኙ መስኮቱ በራሱ ይከፈታል። ጥያቄው ከቀድሞው ነበር በቀጥታ ይታያል፤ ጥያቄው ሲጎድል ወይም ማራገፍ ሲጫን ብቻ `POST https://api.example.com/v1/captcha` ይጠየቃል።
- ደንበኛው መጀመሪያውን ጥሪ በተናጠል ደግሞ ይሞክራል፣ መልሱንም በጥያቄው አካል ውስጥ `extra_li` አድርጎ ይጽፋል፤ ዓይነቱ `EXTRA_CAPTCHA_ANSWER` ነው። መልሱን በቀጥታ ባይነሪ አድርጎ ይጠቀማል፣ ሌሎቹ ማራዘሚያዎች ያለመቀየር ይቆያሉ። መልሱ የተሳሳተ ከሆነ በተመሳሳይ መስኮት ውስጥ ሌላ ጥያቄ ይቀርባል። የንግድ ጥያቄውን ከመላክ በፊት ማረጋገጫ ማድረግ ካስፈለገ `reqCap` ወይም `streamCap`ን ይጠሩ።
- በርካታ ጥያቄዎች በቅደም ተከተል መስኮቶችን ይከፍታሉ፣ እያንዳንዳቸውም የራሱን መልስ ያቀርባል። መስኮቱ ሲዘጋ ተዛማጁ ጥያቄ በ `AbortError` ይጠናቀቃል። ድረ ገጽን ከመቀየር በፊት `unset()`ን በመጠቀም መስኮቱን ይዘጉ፣ የመስመር ጥበቃውን ያሰርዙና አደራደሩን ይመልሱ።
