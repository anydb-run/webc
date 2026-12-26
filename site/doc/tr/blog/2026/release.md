---
date: 2026-12-06T12:00:00Z
tag: #ssg #markdown
---

# WebC SSG ve Sıfır RegEx Markdown Motoru Yayınlandı

Bugün `@webc.site/site` statik site kümesi motorunu ve kendi geliştirdiğimiz sıfır regEx durum makinesi tabanlı Markdown / MathML işleme hattını resmen kullanıma sunuyoruz.

## Bu Mimarlık Yükseltmesi

- Deklaratif `site.nt` yapılandırması; çok dilli statik HTML derlemesini, dil yönlendirme stub sayfalarını (`< 1.5KB`) ve Sitemap / RSS çıktılarını yönetir
- Saf karakter durum makinesi; CommonMark, GFM tabloları, görev listeleri, GitHub Alert ve `$...$` / `$$...$$` formül tespitini ayrıştırır
- Otomatik olarak RealFavicon simge setinin tamamını oluşturun (simge özetini önbelleğe alın, tekrarlanan rasterleştirmeyi atlayın) ve `history.csv` tabanlı çok dilli, kanal bazlı RSS abonelikleri oluşturun
- SEO dostu doğrudan bağlantı çıkışı ve mobil dokunmatik çekmece etkileşimini bir arada sunan duyarlı üst navigasyon bileşenleri `ui/Side` ve `ui/NavMenu`
