# WebC Hakkında

WebC, `@webc.site/*` çekirdek ilkel paketleri ve `ui/` dağıtılabilir modüllerinden oluşur; "SEO uyumlu içerik statik olarak doğrudan çıktı, etkileşim yetenekleri adacık bazında hidrat edilir" mimari sınırına bağlı kalır.

## Formüllerin İsteğe Bağlı İşlenmesi Doğrulaması

Bu sayfa matematiksel formüller içermektedir; derleme ve geliştirme sunucuları bunu otomatik olarak algılayarak `site.nt` yapılandırmasında belirtilen matematiksel yazı tipi stil sayfasını (`18s` için ayrı `m.css`) ve yerel MathML etiketlerini gerektiği gibi enjekte eder. Formül içermeyen sayfalar ise herhangi bir formül betiği veya yazı tipi yükleme ek yükü oluşturmaz.

Satır içi enerji denklemi $E = mc^2$, kaldırma kuvveti formülü $L = \frac{1}{2}\rho v^2 S C_L$ ve Gauss integrali:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Mimari Katmanlar

| Katman | Dizin | Sorumluluk |
| :--- | :--- | :--- |
| Temel ilkel | `pkg/` | Web DOM ilkel, derleme zamanı i18n, Rsbuild, SSG motoru |
| Dağıtılabilir modüller | `ui/` | Stil ilkel, saf JS araçları, etkileşimli bileşenler, düz metin Markdown ve MathML |
| Site grubu birleşimi | `site/` | `site.nt` yönlendirme kuralları, Pug iskelet şablonları, hafif dinamik adacıklar |
