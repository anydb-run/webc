# math: Hafif LaTeX'ten yerel MathML'e dönüştürme ve isteğe bağlı yazı tipi yükleme

Sıfır bağımlılıkla, tamamen JS ile uygulanan bir LaTeX matematik formülü ayrıştırıcısı ve yerel MathML derleyicisi; yerleşik olarak Latin Modern Math WOFF2 yazı tipini ve isteğe bağlı enjeksiyon aracını içerir.

## Kullanım

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// İstemci tarafında @font-face ve biçimlendirme stillerini isteğe bağlı olarak enjekte edin
mathFontEnsure()

// Statik site oluşturmada (SSG) yalnızca formül içeren sayfalarda başlık etiketleri enjekte edilir
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Özellikler

- Lexing ve AST derlemesiyle yerel `<math>`, `semantics` ve `<annotation encoding="application/x-tex">` çıktıları üretir
- Üst ve alt simgeler, kesirler, kökler, matrisler, `cases`, `align`, Yunan harfleri ve kalkülüs operatörlerini destekler
- Yerel olarak barındırılan `font/math.woff2` (Latin Modern Math) yazı tipi, `ui/markdown` ile birlikte isteğe bağlı olarak dinamik yüklenir; formül içermeyen sayfalar için yazı tipi ve betik ek yükü sıfırdır
