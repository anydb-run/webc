# markdown sıfır düzgün ifadəli vəziyyət maşını Markdown parçalayıcısı

Sırf JS vəziyyət maşını ilə həyata keçirilmiş CommonMark / GFM / Frontmatter / Math Markdown parçalayıcısı və HTML kompilyatoru; əsas parçalama kodunda düzgün ifadə yoxdur, daxili izomorfik HTML təhlükəsizlik filtri var və düsturları göstərmək üçün lazımi vaxtda `ui/math` dinamik idxal olunur.

## İstifadə

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` və `toHtml(md_text, opt)` eyni render seçimlərini bölüşür. Hər `mdOptions()` çağırışı müstəqil instans yaradır.

- `setBreaks`, `setStripH1`, `setHeadingIds` və `setExtBlank` müvafiq olaraq sətir sonunu, birinci səviyyəli başlıqların silinməsini, başlıq ID-lərinin yaradılmasını və xarici keçidlərin yeni pəncərədə açılmasını idarə edir.
- `setPrefix(href_prefix, src_prefix = '')` keçid və resurs prefikslərini bir dəfədə təyin edir; resurs prefiksi boş olduqda keçid prefiksi yenidən istifadə olunur.
- `setHrefResolve(resolve)` xüsusi keçid ayırma funksiyasını təyin edir; imzası `resolve(raw, is_img)`-dır, `is_img` şəkil ünvanlarını fərqləndirir. Boş olmayan string qaytarıldıqda üstünlük verilir, boş dəyər qaytarıldıqda isə prefiks birləşdirməsinə geri dönülür.
- `setMathRender(render)` düstur render funksiyasını daxil edir; imzası `render(tex, display)`-dır, `display` düzgün olduqda blok səviyyəli düsturlar render edilir. Göstərilmədikdə standart MathML qaytarılır.
- `setMathFont(url)` asinkron render zamanı yüklənən şrift üslub səhifəsini təyin edir; boş string yükləməni söndürür.
- `parse(md_text = '')` blok səviyyəli AST-ni, `meta`-nı və `has_math`-ı qaytarır. `mdBrief(md_text = '')` `[title, body, meta]` qaytarır. `render(md_text = '', opt?)` və `toHtml(md_text = '', opt?)` `{ html, title, desc, toc_li, meta, has_math }` qaytarır.

## Xüsusiyyətlər

- Düzgün ifadəsiz, sırf simvol əsaslı vəziyyət maşını; brauzerlər, Node və Bun ilə uyğundur
- Frontmatter dəstəklənir (yalnız `tag`, `date`, `author`, `publish` tanınır, hamısı buraxıla bilər; `tag` `#a #b` və ya siyahı formatını dəstəkləyir; `publish: false` işarələnmiş səhifələr inkişaf rejimində təzkərə kimi önizləndirilir, yayımlanma build-də atlanır; başlıq yalnız ilk H1-dən götürülür), GFM cədvəlləri, tapşırıq onay qutuları, GitHub Alert sitat blokları, başlıq çapaları TOC
- Daxili izomorfik vəziyyət maşını XSS filtri (`javascript:`, `vbscript:`, şəkil olmayan `data:` və təhlükəli etiketləri/hadisləri bloklayır)
- Qiymətləri (`$100`) satır daxilindəki düsturlardan (`$E=mc^2$` / `$$...$$`) avtomatik ayırır və lazımi vaxtda `../math/_.js`-i dinamik idxal edir
