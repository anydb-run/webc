# Üst navigasyona göre konumu ve yüksekliği ayarlanan yapışkan kenar çubuğu

Kenar çubuğuna `.DocRail` sınıfını ekleyin ve ana içerikle yan yana yerleştirin. Sayfa kaydırıldığında kenar çubuğu navigasyonun altında sabit kalır; içerik çok uzun olduğunda bağımsız olarak kaydırılabilir.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- Doküman gezinmesi, makale içindekiler ve blog zaman çizelgeleri için [Scroll](https://webc.site/zh/ui/Scroll) kaydırma listesi kullanılır; başlıklar ve filtreleme çubuğu en üstte sabit kalır. Liste kullanılabilir yüksekliği aştığında, kaydırarak veya imleci kaydırma çubuğu alanına getirerek kaydırma çubuğunu görebilirsiniz. Makaleler arasında geçiş yapıldığında, mevcut öğe görünür alana kaydırılır.
- `--nav-top` yapışkan konumun yüksekliğini kontrol eder, varsayılan olarak 82 px ayırır.
- `--rail-gap` alt kısımdaki boşluğu kontrol eder, varsayılan olarak 20 px ayırır. Maksimum yükseklik `100dvh` değerinden bu iki mesafe çıkarılarak hesaplanır.
- [Menu](https://webc.site/zh/ui/Menu) ve [Timeline](https://webc.site/zh/ui/Timeline) bileşenleri kenar çubuğu stillerini zaten içerir. Çok sütunlu düzenler [DocGrid](https://webc.site/zh/ui/DocGrid) ile birlikte kullanılabilir.
