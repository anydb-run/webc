# Ümumi şəbəkə və interfeys konfiqurasiyası

`@i18n.site/icode/hix/net.js` əsasında yüngül ümumi konfiqurasiya və sorğu aləti modulu; `globalThis.fetch` dəyişdirilmir.

- `netConf(opt_li)`：`[açar sabiti, dəyər]` demetləri siyahısı əsasında ümumi API prefiksini, ötürmə qatını, doğrulama kodu prosessorunu və xəta geri çağırmasını konfiqurasiya edir
- `apiUrl(path)`：nisbi yolu ümumi `NET_API`（`CONF[NET_BASE]`）prefiksində birləşdirir; mütləq ünvanları olduğu kimi qaytarır
- `fReq` / `fTxt` / `fJson` / `fBin`：varsayılan olaraq etimad məlumatlarını daşıyır və cari `@webc.site/i18n` dil başlığını `accept-language` avtomatik əlavə edir; şəbəkə və ya uğursuz vəziyyətlərdə avtomatik olaraq `NET_ON_ERR`-i işə salır
- `fRaw(url, init)`：`apiUrl`-i birləşdirir, etimad məlumatlarını və `accept-language` başlığını daşıyır, eləcə də `[status, Uint8Array]` qaytarır; status kodlarını özünün fərqləndirməsi lazım olan ikili interaktiv komponentlər üçün nəzərdə tutulub
- `optPick(opt_li, key)`：`[[açar, dəyər], ...]` siyahısından konfiqurasiya maddəsini son yazma üstünlüyü qaydasında oxuyur

## Konfiqurasiya maddəsi sabitləri

- `NET_API`：əsas API prefiksi; `set(NET_BASE, val)` ilə yazılır
- `NET_FETCH`：fərdi ötürmə funksiyası `(url, init) => Promise<Response>`; `null` ötürüldükdə orijinal `fetch`-ə qayıdır
- `NET_ON_CAPTCHA`：`set(ON_CAPTCHA, fn)` vasitəsilə qeydə alınan doğrulama kodu emalı funksiyası
- `NET_ON_ERR`：ümumi xəta geri çağırması `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Ümumi interfeys prefiksini, doğrulama kodu pəncərəsini və xəta bildirişlərini konfiqurasiya edin
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
