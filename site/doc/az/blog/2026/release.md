---
date: 2026-12-06T12:00:00Z
tag: #ssg #markdown
---

# WebC SSG və regular ifadələrdən azad Markdown mühərrikinin buraxılışı

Bu gün rəsmi olaraq `@webc.site/site` statik sayt qrupu mühərrikini və özümüz tərəfindən inkişaf etdirilən regular ifadələrdən azad vəziyyət maşınına əsaslanan Markdown / MathML renderlama xəttini təqdim edirik.

## Bu dəfəki arxitektura yenilənməsi

- Deklarativ `site.nt` konfiqurasiyası çoxdilli statik HTML quruluşunu, dil keçid stub səhifələrini (`< 1.5KB`) və Sitemap / RSS çıxışını idarə edir
- Təmiz simvol vəziyyət maşını CommonMark, GFM cədvəlləri, tapşırıq siyahıları, GitHub Alert blokları və `$...$` / `$$...$$` düstur təhlili həyata keçirir
- RealFavicon üçün tam ikon dəstinin avtomatik yaradılması (ikon xülasəsinin önbelleklənməsi, təkrar rasterləşdirmənin keçilməsi) və `history.csv` əsasında çoxdilli, kanal üzrə bölünmüş RSS abunəliklərinin yaradılması
- Responziv yuxarı naviqasiya komponentləri `ui/Side` və `ui/NavMenu` — SEO üçün birbaşa link çıxışı ilə mobil cihazlarda gest əsaslı şüvürlü menyu interaktivliyi eyni anda dəstəklənir
