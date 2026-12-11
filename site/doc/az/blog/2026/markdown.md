---
title: Sıfır regularlı vəziyyət maşını Markdown-u və tələb üzrə MathML dizaynı
date: 2026-12-02T10:00:00Z
---

# Sıfır regularlı vəziyyət maşını Markdown-u və tələb üzrə MathML dizaynı

İlk ekran paketinin həcmini nəzarətdə saxlamaq və mürəkkəb regular ifadələrin geri qayıtma xərcini aradan qaldırmaq üçün `ui/markdown` modulunda təhlili tamamilə simvol kodlarına əsaslanan vəziyyət maşını ilə həyata keçiririk və düstur mövcud olduqda `ui/math` modulunu tələb üzrə gecikdirilmiş yükləmə ilə əlavə edirik.

## Əsas iş axını

1. İlk sətirin skan edilməsi və Frontmatter açar-dəyər cütlərinin çıxarılması; sənədin orijinal başlığı və tarix meta məlumatları saxlanılır
2. Bllok səviyyəli vəziyyət maşını başlıqları, GFM cədvəllərini, tapşırıq siyahılarını, GitHub Alert bloklarını və `$$...$$` düstur bloklarını müəyyənləşdirir
3. Sətir daxilində skan əks işarəli kodu, keçidləri, vurğulamanı və `$...$` sətir daxilində düsturları müəyyənləşdirir, həmçinin `has_math` işarəsini çıxarır
4. XSS təhlükəsizliyi üçün təhlükəli etiketlər və protokol atributları süzüldükdən sonra `ui/math` modulu və öz serverində yerləşdirilən `math.woff2` şrifti tələb üzrə əlavə edilir
