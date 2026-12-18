# markdown sıfır düzgün ifadəli vəziyyət maşını Markdown parçalayıcısı

Sırf JS vəziyyət maşını ilə həyata keçirilmiş CommonMark / GFM / Frontmatter / Math Markdown parçalayıcısı və HTML kompilyatoru; əsas parçalama kodunda düzgün ifadə yoxdur, daxili izomorfik HTML təhlükəsizlik filtri var və düsturları göstərmək üçün lazımi vaxtda `ui/math` dinamik idxal olunur.

## İstifadə

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Asinxron göstərmə: yalnız matematik düstur aşkar edildikdə ui/math və WOFF2 şriftləri dinamik yüklənir
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Sinkron parçalama və göstərmə
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Xüsusiyyətlər

- Düzgün ifadəsiz, sırf simvol əsaslı vəziyyət maşını; brauzerlər, Node və Bun ilə uyğundur
- Frontmatter dəstəyi (yalnız `tag`, `date`, `author`, `publish` tanınır; hamısı ixtiyaridir; `tag: #a #b` və ya siyahı formatında yazıla bilər, `publish: false` olan səhifələr quruluş zamanı birbaşa keçilir, başlıq üçün yalnız ilk H1 götürülür), GFM cədvəlləri, tapşırıq yoxlama qutuları, GitHub Alert sitat blokları, başlıq ankerli TOC
- Daxili izomorfik vəziyyət maşını XSS filtri (`javascript:`, `vbscript:`, şəkil olmayan `data:` və təhlükəli etiketləri/hadisləri bloklayır)
- Qiymətləri (`$100`) satır daxilindəki düsturlardan (`$E=mc^2$` / `$$...$$`) avtomatik ayırır və lazımi vaxtda `../math/_.js`-i dinamik idxal edir
