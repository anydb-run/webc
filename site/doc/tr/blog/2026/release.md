---
title: WebC SSG ve Sıfır RegEx Markdown Motoru Yayınlandı
date: 2026-12-06T12:00:00Z
---

# WebC SSG ve Sıfır RegEx Markdown Motoru Yayınlandı

Bugün `@webc.site/site` statik site kümesi motorunu ve kendi geliştirdiğimiz sıfır regEx durum makinesi tabanlı Markdown / MathML işleme hattını resmen kullanıma sunuyoruz.

## Bu Mimarlık Yükseltmesi

- Deklaratif `site.nt` yapılandırması; çok dilli statik HTML derlemesini, dil yönlendirme stub sayfalarını (`< 1.5KB`) ve Sitemap / RSS çıktılarını yönetir
- Saf karakter durum makinesi; CommonMark, GFM tabloları, görev listeleri, GitHub Alert ve `$...$` / `$$...$$` formül tespitini ayrıştırır
- RealFavicon için tam ikon setini otomatik oluşturur (`.favicon.hash` önbelleği tekrarlayan rasterleştirmeyi atlar) ve `history.csv` tabanlı çok dilli, kanal bazlı RSS abonelikleri üretir
- SEO dostu doğrudan bağlantı çıkışı ve mobil dokunmatik çekmece etkileşimini bir arada sunan duyarlı üst navigasyon bileşenleri `ui/Side` ve `ui/NavMenu`
