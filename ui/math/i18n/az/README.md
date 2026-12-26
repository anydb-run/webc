# math yüngül LaTeX-dən nativ MathML-ə çevirmə və ehtiyaca görə şrift yükləmə

Təmiz JS vasitəsilə LaTeX düsturlarını nativ MathML-ə kompilyasiya edin. [Markdown](../../../markdown/i18n/zh/README.md) ilə [scan](../../../scan/i18n/zh/README.md) modulunun simvol skanlaması, mötərizə cütləşdirmə və qaçış məntiqi ortaqdır, üçüncü tərəf təhlil asılılığı yoxdur.

## Inteqrasiya nöqtələri

Minimum çağırış `mathml(tex)` satır daxili düsturun HTML strununu qaytarır. Ayrı sətirdə göstərilməsi üçün ikinci parametr kimi `true` ötürün. Brauzer tərəfində şriftləri yükləmək üçün `mathFontEnsure(url)` istifadə edilə bilər, statik səhifələr üçün isə başlıq məzmununu yaratmaqda `mathHeadHtml(url)` istifadə olunur.

## İstifadə qaydası

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Statik sayt generasiyası (SSG) yalnız düsturlar olan səhifələrdə site.nt math.font konfiqurasiyasına uyğun olaraq başlıq etiketlərini daxil edir
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Xüsusiyyətlər

- Üst səviyyə ifadələri fərdi təhlil edib çıxış verir və `<annotation encoding="application/x-tex">` daxilində düsturun mənbə kodunu saxlayır
- Yuxarı və aşağı indeksləri, kəsrləri, kökləri, matrisləri, `cases`, `align`, yunan hərflərini və məhdad hesabı operatorlarını dəstəkləyir
- Modul idxal edilərkən `18s@0.2.26/m.css` avtomatik dinamik şəkildə yüklənir, sayt `site.nt` konfiqurasiyasındakı `math.font` vasitəsilə bunu əvəz edə bilər, düsturlar olmayan səhifələrdə şrift və skript yükü sıfırdır

## Parametrlər və ixraclar

- Standart ixrac `mathml(tex, block = false)` funksiyasıdır: `tex` LaTeX mənbəyidir, `block` həqiqi olduqda `display="block"` əlavə olunur və nativ MathML strunu qaytarılır.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: sənədə şrift üslub cədvəli və əsas tərtibat qaydalarını daxil edir, `doc` təqdim olunmadıqda `false` qaytarır. Birinci daxil etmədə `true`, eyni məzmunlu üslub artıq mövcud olduqda isə `false` qaytarır. Fərqli `css_url` ötürüldükdə mövcud keçid ünvanı yenilənir.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: statik səhifə başlığında istifadə olunan `<link data-webc-math>` və daxili `<style data-webc-math>` strunlarını yaradır.
- `MATH_CSS`, `MATH_CSS_URL` və `MATH_FONT_FAMILY` sabitləri ixrac olunur; bunlar müvafiq olaraq əsas tərtibat qaydalarını, standart şrift ünvanını və `m` şrift ailəsi adını təmin edir.
