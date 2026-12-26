# markdown sıfır düzenli ifade durum makinesi Markdown ayrıştırıcısı

Saf JS durum makinesiyle uygulanan CommonMark / GFM / Frontmatter / Math Markdown ayrıştırma ve HTML derleyicisi; çekirdek ayrıştırma kodu sıfır düzenli ifade kullanır, yerleşik izomorfik HTML güvenlik filtresi bulunur ve formülleri işlemek için `ui/math` modülünü gerektiğinde dinamik olarak içe aktarır.

## Kullanım

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` ve `toHtml(md_text, opt)` aynı işaretleme seçeneklerini paylaşır. Her `mdOptions()` çağrısı bağımsız bir örnek oluşturur.

- `setBreaks`, `setStripH1`, `setHeadingIds` ve `setExtBlank` sırasıyla satır sonlarını, birinci düzey başlıkların kaldırılmasını, başlık kimliklerinin oluşturulmasını ve harici bağlantıların yeni pencerede açılmasını kontrol eder.
- `setPrefix(href_prefix, src_prefix = '')`, bağlantı ve kaynak öneklerini tek seferde ayarlar; kaynak ön eki boş bırakıldığında bağlantı ön eki yeniden kullanılır.
- `setHrefResolve(resolve)`, imzası `resolve(raw, is_img)` olan özel bir bağlantı çözümleme işlevi ayarlar; `is_img` resim adreslerini ayırt eder. Boş olmayan bir dize döndürüldüğünde bu öncelikli olarak kullanılır, boş değer döndürüldüğünde ise ön ek birleştirmesine geri dönülür.
- `setMathRender(render)`, imzası `render(tex, display)` olan bir formül işaretleme işlevi ekler; `display` değeri true olduğunda blok düzeyinde formüller işaretleme edilir. Belirtilmezse varsayılan MathML döndürülür.
- `setMathFont(url)`, asenkron işaretleme sırasında yüklenen yazı tipi stil sayfasını belirtir; boş bir dize yüklemeyi devre dışı bırakır.
- `parse(md_text = '')`, blok düzeyinde AST, `meta` ve `has_math` döndürür. `mdBrief(md_text = '')`, `[title, body, meta]` döndürür. `render(md_text = '', opt?)` ve `toHtml(md_text = '', opt?)`, `{ html, title, desc, toc_li, meta, has_math }` döndürür.

## Özellikler

- Sıfır düzenli ifadeye sahip, saf karakter tabanlı durum makinesi; tarayıcı, Node ve Bun ile uyumludur
- Frontmatter desteği（yalnızca `tag`, `date`, `author`, `publish` tanınır, tümü atlanabilir; `tag` `#a #b` veya liste yazımını destekler; `publish: false` olarak işaretlenen sayfalar geliştirme modunda taslak olarak önizlenir, yayın derlemesinde atlanır; başlık yalnızca ilk H1'den alınır）、GFM tabloları、görev onay kutuları、GitHub Alert alıntı blokları、başlık çapası TOC
- Yerleşik izomorfik durum makinesi XSS filtresi (`javascript:`, `vbscript:`, resim olmayan `data:` verileri ile tehlikeli etiketleri/olayları engeller)
- Fiyatları (`$100`) satır içi formüllerden (`$E=mc^2$` / `$$...$$`) otomatik olarak ayırır, `../math/_.js` modülünü gerektiğinde dinamik olarak içe aktarır
