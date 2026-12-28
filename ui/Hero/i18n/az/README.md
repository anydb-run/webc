# Baş səhifənin ilk ekran üçün adaptiv yerləşdirməsi

Geniş ekranda sol tərəfdə başlıq, qısa təsvir və əməliyyat düymələri, sağ tərəfdə isə loqo yerləşdirilir. Dar ekranda loqo və başlıq yan-yana ortalanır, qısa təsvir və düymələr ayrı-ayrı sətirlərdə göstərilir. Yerləşdirmə dəyişəndə əvvəlki düyünlər və animasiya proqresi qorunur.

## İnteqrasiya nümunəsi

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Səni intellekt üçün yaradılmış yeni inkişaf paradigması</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Bütün komponentlər</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Sənədlər</a>
      </div>
    </div>
  </div>
</section>
```

## İstifadə qaydaları

- Komponent yalnız üslub təmin edir, quraşdırma funksiyalarının çağırılması tələb olunmur. Loqo ya şəkil, ya da kanvas əhatə edən konteyner ola bilər. İnteraksiya və təmizləmə istifadəçilərin məsuliyyətidir.
- Qısa təsvir və əməliyyat sahəsi hər ikisi buraxıla bilər. Dar ekranda iki düymə eyni enə malikdir, tək düymə isə əməliyyat sahəsini tam tutur. Uzun mətn sətirlərə bölünə bilər.
- Kök düyünə `--hero-title` və `--hero-title-sm` dəyişənlərini təyin edərək geniş və dar ekranlar üçün başlıq font ölçüsünü uyğunlaşdırın. Əsas düymə `--bg-main`-dən istifadə edir.

## Brend logotipindən istifadə

Kök düyünə `Branded` əlavə edin; başlıq mətnini saxlamaq üçün `<h1><span>Marka adı</span></h1>` strukturlarından istifadə edin və `--hero-aspect`-i söz markasının en-boy nisbətinə bərabər təyin edin. Söz markasının SVG mənbə kodu JS `?raw` importu vasitəsilə [Word3d](../../../Word3d/i18n/zh/README.md) modulu üçün ötürülür; `--hero-word` artıq istifadə olunmur. Dar ekranda ümumi enlikdən aralıq çıxılır, nəticə söz markasının en-boy nisbətinə artıq birə bölünərək ikon və söz markasının ortaq hündürlüyü hesablanır. İkonun dörd tərəfində bərabər miqdarda şəffaf boşluq varsa, tək tərəf boşluğunun nisbətini `--hero-inset` ilə təyin edin. Geniş ekranda ikon sol məzmunun hündürlüyünə uyğun düzülür və sahə yetərli olmadıqda ölçüsü məhdudlaşdırılır. Çap və məcburi rəng rejimlərində ilkin başlıq göstərilir.

`--hero-wide` və `--hero-narrow` ayrılıqda Çin dilində geniş ekran mətn sahəsinin və dar ekranda bütün qrupun məzmununun maksimum enini idarə edir. Təqdimat `--hero-ink` və `--hero-edge` ilə mətn rəngini və aşağı kənar rəngini təyin edir. Şablon kök düyündə cari tərcümənin uzunluğuna əsasən birinci ekran üçün başlanğıc qiymət kimi `--hero-chars` təqdim edir; `heroView` işə salınanda eyni zamanda təmiz skript komponenti [textFit](../../../textFit/i18n/zh/README.md) əlavə olunur və off-screen kanvas ölçüsü ilə dinamik proqramlaşdırma vasitəsilə hər dil üçün enə ən uyğun `--hero-size` qiyməti avtomat hesablanır. Çin tam enli hərfləri minimum 16 piksel, dar ekran maksimum 22 piksel, geniş ekran maksimum 26 piksel; qısa cümlələr hərflər arası boşluqla düzləndirilir.

İkonla sinxron hərəkət tələb olunduqda [Üçölçülü söz markası](../../../Word3d/i18n/zh/README.md) başlıq quruluşundan istifadə edin. Statik ehtiyat şəkil [Stage3d](../../../Stage3d/i18n/zh/README.md) tərəfindən JS vasitəsilə ötürülür və ehtiyac olduqda quraşdırılır. [Üçölçülü mətn](../../../Text3d/i18n/zh/README.md) oxuma ardıcıllığı ilə kontur çəkir və söz markası ilə sinxron şəkildə rəngləyir. Dinamik effektlər söndürüldükdə ilkin tərcümə göstərilir.
