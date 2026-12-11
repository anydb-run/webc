# Saytda yenilənməsiz bloklama və xarici keçidlərin yeni pəncərədə açılması

Brauzer tərəfi üçün sırf JS əsaslı keçid təsnifatı və klikləmə bloklama alətidir. Eyni domenə aid HTML keçidləri marşrutlaşdırma və ya PJAX vasitəsilə yenilənməsiz şəkildə idarə edilir, xarici keçidlər isə avtomatik yeni pəncərədə açılır (yalnız veb tərəfi üçün).

## İstifadə nümunələri

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## İxrac interfeysləri

- `selfLink(a, e, skip_li)`: Eyni domenə aid HTML keçidlərində standart keçidi bloklayır və `[url, same_doc, hash]` qaytarır (xarici keçidlər üçün avtomatik `target="_blank"` və `rel="noopener noreferrer"` əlavə olunur, `null` qaytarılır)
- `linkBind(root, onNav, skip_li)`: Konteyner üzərində `click` hadisəsini proksi edir, geri çağırma imzası `(url, same_doc, hash, link)` şəklindədir, deaktivləşdirmə funksiyasını qaytarır
- `DEFAULT_SKIP_LI`: Avtomatik atlanan statik resurs prefiksləri siyahısı (`/static/`, `/ls/`, `/font/` və s.)
