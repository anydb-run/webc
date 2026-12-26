# math: Hafif LaTeX'ten yerel MathML'e dönüştürme ve isteğe bağlı yazı tipi yükleme

Saf JS kullanarak LaTeX formüllerini yerel MathML'e derler. [Markdown](../../../markdown/i18n/zh/README.md) ile [scan](../../../scan/i18n/zh/README.md) modüllerinin karakter tarama, parantez eşleştirme ve kaçış mantığını paylaşır; üçüncü taraf ayrıştırma bağımlılığı yoktur.

## Entegrasyon noktaları

En basit çağırma `mathml(tex)` satır içi formülün HTML dizesini döndürür. Formülün kendi satırında yer alması gerekiyorsa ikinci parametre olarak `true` geçirin. Tarayıcı tarafında yazı tipini yüklemek için `mathFontEnsure(url)` kullanılabilir; statik sayfalar için başlık içeriğini oluşturmak üzere `mathHeadHtml(url)` kullanılır.

## Kullanım

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Statik site oluşturmada (SSG), yalnızca formül içeren sayfalarda site.nt math.font yapılandırmasına göre başlık etiketleri eklenir
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Özellikler

- En üst düzey ifadeleri tek tek ayrıştırıp çıktı olarak verir ve formülün kaynak kodunu `<annotation encoding="application/x-tex">` içinde korur
- Üst ve alt simgeler, kesirler, kökler, matrisler, `cases`, `align`, Yunan harfleri ve kalkülüs operatörlerini destekler
- Modül içe aktarıldığında `18s@0.2.26/m.css` otomatik olarak dinamik biçimde yüklenir; site `site.nt` içindeki `math.font` aracılığıyla bu yapılandırmayı geçersiz kılabilir. Formül içermeyen sayfalar için yazı tipi ve betik yükü sıfırdır

## Parametreler ve dışa aktarılanlar

- Varsayılan dışa aktarım `mathml(tex, block = false)` fonksiyonu: `tex` LaTeX kaynak kodudur; `block` doğru olduğunda `display="block"` eklenir ve yerel MathML dizesi döndürülür.
- `mathFontEnsure(css_url = '', doc = globalThis.document)` fonksiyonu: Belgeye yazı tipi stil sayfasını ve temel biçimlendirme kurallarını ekler. `doc` eksikse `false` döndürür. İlk eklemede `true`, stil zaten mevcutsa veya aynı içeriğe sahipse `false` döndürür. Farklı bir `css_url` geçildiğinde mevcut bağlantı adresi güncellenir.
- `mathHeadHtml(css_url = MATH_CSS_URL)` fonksiyonu: Statik sayfaların başlığı için kullanılacak `<link data-webc-math>` ve satır içi `<style data-webc-math>` dizesini oluşturur.
- Temel biçimlendirme kurallarını, varsayılan yazı tipi adresini ve `m` yazı tipi ailesi adını sırasıyla sağlayan `MATH_CSS`, `MATH_CSS_URL` ve `MATH_FONT_FAMILY` sabitleri dışa aktarılır.
