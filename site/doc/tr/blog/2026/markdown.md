---
title: Düzenli İfadesiz Durum Makinesi Markdown ve İsteğe Bağlı MathML Tasarımı
date: 2026-12-02T10:00:00Z
---

# Düzenli İfadesiz Durum Makinesi Markdown ve İsteğe Bağlı MathML Tasarımı

İlk ekran paket boyutunu kontrol etmek ve karmaşık düzenli ifadelerin geri izleme yükünü ortadan kaldırmak amacıyla `ui/markdown` içinde ayrıştırma işlemini tamamen karakter kodu tabanlı durum makinesi üzerine inşa ettik ve formül varlığında `ui/math` modülünü isteğe bağlı olarak gecikmeli yükler hale getirdik.

## Temel İş Akışı

1. İlk satır taraması ve Frontmatter anahtar-değer çiftlerinin ayıklanması; orijinal belge başlığı ve tarih meta verileri korunur
2. Block düzeyindeki durum makinesi başlıkları, GFM tablolarını, görev listelerini, GitHub Alert'lerini ve `$$...$$` formül bloklarını tanır
3. Satır içi tarama ters tırnaklı kodları, bağlantıları, vurgulamaları ve `$...$` satır içi formülleri tanır, ayrıca `has_math` bayrağını üretir
4. XSS güvenliği açısından tehlikeli etiketler ve protokol öznitelikleri temizlendikten sonra, `ui/math` modülü ile kendi sunucudan hizmet veren `math.woff2` yazı tipi isteğe bağlı olarak dahil edilir
