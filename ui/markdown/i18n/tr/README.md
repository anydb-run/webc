# markdown sıfır düzenli ifade durum makinesi Markdown ayrıştırıcısı

Saf JS durum makinesiyle uygulanan CommonMark / GFM / Frontmatter / Math Markdown ayrıştırma ve HTML derleyicisi; çekirdek ayrıştırma kodu sıfır düzenli ifade kullanır, yerleşik izomorfik HTML güvenlik filtresi bulunur ve formülleri işlemek için `ui/math` modülünü gerektiğinde dinamik olarak içe aktarır.

## Kullanım

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Asenkron işleme: Yalnızca matematiksel formül algılandığında ui/math ve WOFF2 yazı tipini dinamik olarak yükler
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Senkron ayrıştırma ve işleme
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Özellikler

- Sıfır düzenli ifadeye sahip, saf karakter tabanlı durum makinesi; tarayıcı, Node ve Bun ile uyumludur
- Frontmatter desteği (yalnızca `tag`, `date`, `author`, `publish` tanımlanır; hepsi isteğe bağlıdır; `tag: #a #b` veya liste formatında yazılabilir, `publish: false` olan sayfalar derleme sırasında doğrudan atlanır, başlık olarak yalnızca ilk H1 alınır), GFM tabloları, görev onay kutuları, GitHub Alert alıntı blokları, başlık çapraz referanslı TOC
- Yerleşik izomorfik durum makinesi XSS filtresi (`javascript:`, `vbscript:`, resim olmayan `data:` verileri ile tehlikeli etiketleri/olayları engeller)
- Fiyatları (`$100`) satır içi formüllerden (`$E=mc^2$` / `$$...$$`) otomatik olarak ayırır, `../math/_.js` modülünü gerektiğinde dinamik olarak içe aktarır
