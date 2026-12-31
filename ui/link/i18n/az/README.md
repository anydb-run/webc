# Saytda yenilənməsiz bloklama və xarici keçidlərin yeni pəncərədə açılması

Brauzer üçün nəzərdə tutulmuş, təmiz JS əsasında işləyən keçidlərin təsnifatı və kliklərin bloklaşdırılması alətidir. Eyni mənşəli HTML keçidləri marşrutlaşdırmaya ötürülür, xarici keçidlər isə avtomatik yeni pəncərədə açılır (yalnız veb versiyası üçün uyğundur).

## İnteqrasiya qaydaları

Konteynerdə bir neçə dinamik keçid olduqda `linkBind(root, onNav)` yalnız bir dəfə bağlanır. `onNav` hədəf ünvanı, eyni səhifədə olub-olmadığını, ankoru və ilkin keçidi qəbul edir. [Marşrutlaşdırma](https://webc.site/zh/ui/router) tərəfindən artıq idarə olunan səhifələrdə təkrar bağlamağa ehtiyac yoxdur. Konteyner kaldırıldıqda qaytarılan bağlamadan azadetmə funksiyasını icra edin.

## İstifadə nümunələri

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## İxrac interfeysləri

- `selfLink(a, e, skip_li?, local?)`: Eyni mənşəli HTML keçidlərində standart keçidi bloklayır və `[url, same_doc, hash]` qaytarır (xarici keçidlərə avtomatik `target="_blank"` və `rel="noopener noreferrer"` əlavə edilərək `null` qaytarılır)
- `linkBind(root, onNav, skip_li?, local?)`: Konteynerdə `click` hadisəsini vasitəçiliklə idarə edir, geri çağırma imzası `(url, same_doc, hash, link)` şəklindədir və silmə funksiyasını qaytarır
- `DEFAULT_SKIP_LI`: Avtomatik atlanan statik resurs prefiksləri siyahısı (`/static/`, `/ls/`, `/font/` və s.)
- `local` default olaraq `false` qiymətini alır. Lokal faylın önizlənməsi zamanı `true` ötürülməklə eyni protokolun kök yollarına və ankor keçidlərinə mane olmaq mümkündür.
