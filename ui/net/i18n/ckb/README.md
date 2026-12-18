# ڕێکخستنی گشتی تۆڕ و ڕووکارەکان

ماژوولێکی سووک بۆ ڕێکخستنی گشتی و ئامرازی داواکارییەکان، بنەمای `@i18n.site/icode/hix/net.js`، کە `globalThis.fetch` ناگۆڕێت.

- `netConf(opt_li)`: بە لیستی جووتەکانی `[کلیلی نەگۆڕ، بەها]`، پێشگری APIـی گشتی، چینەی گواستنەوە، پرۆسێسەری کۆدی پشتڕاستکردنەوە و کەڵبەری هەڵە ڕێک دەخات
- `apiUrl(path)`: ڕێڕەوی ڕێژەیی بە پێشگری گشتیی `NET_API` (`CONF[NET_BASE]`)ەوە یەک دەخاتەوە، ناونیشانی تەواو بە هەمان شێوە دەگەڕێنێتەوە
- `fReq` / `fTxt` / `fJson` / `fBin`: بە بنەڕەتی هەژمارە تایبەتەکان لەگەڵ دەبەن و بە شێوەی خۆکار سەریەکەی زمان `accept-language`ـی ئێستای `@webc.site/i18n` زیاد دەکەن، لە دۆخی تۆڕی خراپ یان دۆخی سەرکەوتوونەبوودا خۆکارانە `NET_ON_ERR` هەڵدەدەن
- `fRaw(url, init)`: `apiUrl` یەک دەخاتەوە، هەژمارە تایبەتەکان و `accept-language` لەگەڵ دەبەت و `[status, Uint8Array]` دەگەڕێنێتەوە، بۆ ئەو پێکهاتە دووانەییانەی کە پێویستیان بە جیاکردنەوەی کۆدی دۆخ بە دەستکارییە هەیە
- `optPick(opt_li, key)`: لە لیستی `[[کلیل، بەها], ...]` دا، بەپێی ڕیزبەندی نووسینی دوایین (داپۆشین)، ماددەی ڕێکخستن بخوێنێتەوە

## نەگۆڕەکانی ماددەکانی ڕێکخستن

- `NET_API`: پێشگری سەرەکیی API، بە `set(NET_BASE, val)` دەنووسرێتەوە
- `NET_FETCH`: فەنکشنی گواستنەوەی داڕێژراو `(url, init) => Promise<Response>`؛ کاتێک `null` دەنێردرێت، `fetch`ـی بنەڕەتی دەگەڕێنێتەوە
- `NET_ON_CAPTCHA`: فەنکشنی پرۆسێسکردنی کۆدی پشتڕاستکردنەوە کە بۆ `set(ON_CAPTCHA, fn)` تۆمار دەکرێت
- `NET_ON_ERR`: کەڵبەری هەڵەی گشتی `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// ڕێکخستنی پێشگری گشتیی ڕووکار، پەنجەرەی کۆدی پشتڕاستکردنەوە و ئاگادارکردنەوەی هەڵە
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
