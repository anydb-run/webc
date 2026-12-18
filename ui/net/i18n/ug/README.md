# جۇملىي تور ۋە API تەڭشەكلىرى

`@i18n.site/icode/hix/net.js` ئاساسىدىكى يېنىك جۇملىي تەڭشەك ۋە سورىما قورال مودۇلى، `globalThis.fetch` نى ئۆزگەرتەلمەيدۇ.

- `netConf(opt_li)`：`[ئاچقۇچ تۇراقلىق، قىممەت]` تۈپل روخىنى ئاساس قىلىپ جۇملىي API بېشىنى، يەتكۈزۈش قەۋىتىنى، تەستىكلەش كودى بىر تەرەپ قىلغۇچىسى ۋە خاتالىق قايتۇرغۇچىسىنى تەڭشەيدۇ
- `apiUrl(path)`：ناپىس يولنى جۇملىي `NET_API`（`CONF[NET_BASE]`）بېشىغا تېتىدۇ، مۇتلەق ئادرېسنى ئەسلىدە قايتۇرىدۇ
- `fReq` / `fTxt` / `fJson` / `fBin`：ئاستانەدە ئىسپاتلىق مەلۇماتنى ئېلىپ، ھازىرقى `@webc.site/i18n` تىل بېشى `accept-language` نى ئاپتوماتىك قوشىدۇ؛ تور يامىسلىقى يامى مۇۋپەققىيەتسىز ھالەتتە `NET_ON_ERR` ئاپتوماتىك ئىجرا قىلىنىدۇ
- `fRaw(url, init)`：`apiUrl` نى تېتىپ، ئىسپاتلىق مەلۇمات ۋە `accept-language` نى ئېلىپ `[status, Uint8Array]` قايتۇرىدۇ؛ ھالەت كودىنى ئۆزى پەرق قىلىش زۆرۈر بىنارى ئامىلاش مودۇللىرى ئۈچۈن ئىشلىتىلىدۇ
- `optPick(opt_li, key)`：`[[ئاچقۇچ، قىممەت], ...]` روخىدىن كېيىن يېزىلغان بىلەن ئۆزگەرتىش تەرتىپى بويۇنچە تەڭشەك تۈپىنى ئوقۇيدۇ

## تەڭشەك تۈپلىرىنىڭ تۇراقلىق قىممەتلىرى

- `NET_API`：ئاساسىي API بېشى، `set(NET_BASE, val)` غا يېزىلىدۇ
- `NET_FETCH`：ئۆزلەشتۈرۈلگەن يەتكۈزۈش فۇنكسىيەسى `(url, init) => Promise<Response>`؛ `null` سۇنسا ئەسلىي `fetch` قا قايتىدۇ
- `NET_ON_CAPTCHA`：`set(ON_CAPTCHA, fn)` غا تىزىلغان تەستىكلەش كودى بىر تەرەپ قىلغۇچى فۇنكسىيەسى
- `NET_ON_ERR`：جۇملىي خاتالىق قايتۇرغۇچى فۇنكسىيەسى `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// جۇملىي API بېشى، تەستىكلەش كودى كۆرگەزمىسى ۋە خاتالىق ئېلان قىلىشنى تەڭشەش
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
