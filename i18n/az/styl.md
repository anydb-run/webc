# Üslub və qüsursuz dizayn standartları

[Lg](../../ui/Lg/) dizayn tokenləri, [Bg](../../ui/Bg/) qüsursuz kətanı və [Btn](../../ui/Btn/) düymə sistemi əsasında üslubları sadə və təkrar istifadə olunan saxlayın; qradiyentləri və ölçüləri əlavə əl ilə yazmayın.

## 1. Əsas üslub komponentlərindən və dəyişən tokenlərindən istifadə

- Çox yerdə təkrar istifadə olunan rəng, qradyent və düzülüş parametrləri üçün əvvəlcə `Lg` vasitəsilə `:root`-də minimal şəkildə təyin edilmiş əsas dəyişənlərdən (yalnız bir komponentin ayrıca önizlənməsini dəstəkləmək üçün ehtiyat defolt dəyərlərlə) istifadə edin; yalnız tək komponentdə istifadə olunan lokal vizual dəyərləri birbaşa komponentin `_.styl` faylına yazın:
  - Rəng səviyyələri: `var(--c-ink, #111)`、`var(--c-txt, #333)`、`var(--c-sub, #666)`、`var(--c-meta, #86868b)`、`var(--c-line, #00000014)`
  - Vurğu və əks-əlaqə: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Səthlər və başlıqlar: `var(--bg-glass)`、`var(--bg-main)`、`var(--bg-head)`、`var(--sh-head)`
  - Düzülüş ritmi: `var(--w-max)`、`var(--pad-x)`、`var(--inset-x)`、`var(--sp-sec)`
- Düymə üslubları vahid şəkildə JS vasitəsilə `import '../Btn/_.js'` ilə idxal edilməli və sinif adlarından təkrar istifadə edilməlidir; biznes komponentlərində və ya `demo/_.styl` faylında düymə ölçülərini və fonlarını yenidən yazmaq qadağandır:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: adi, əsas rəngli və xəbərdarlıq düymələri
  - `.BtnC`: `44x44px` ölçülü dairəvi üzən alət düyməsi (`Back`, `I18nBtn`, `SearchBtn` tərəfindən ortaq istifadə olunur)
  - `.BtnIco`: `32x32px` ölçülü satır daxilində ikon düyməsi (sıxılma və sətirə keçməni qarşılamaq üçün avtomatik `flex-shrink: 0`)
- Sə

## 2. Skop və sinif adlarının toqquşmasının qarşısının alınması

- Üslublar komponentin öz kök sinif adının altında yazılır (məsələn, `.Card`, `.Tab`, `.Box`).
- Komponent daxilindəki alt elementlərin sinif adlarının digər komponentlərin kök sinif adları ilə eyni olması qəti qadağandır, birləşdirilmə zamanı üslubların bir-birinə keçməsinin qarşısı alınmalıdır:
  - `Box` pop-upunun məzmun qabığı `.BoxCard` istifadə edir, `Card` komponentinin `.Card` sinfi ilə eyni ad daşımır
  - `Tab` nişan paneli `.TabNav` istifadə edir, `Nav` komponentinin `.Nav` sinfi ilə eyni ad daşımır (`pointer-events: none` irsiyyətinin qarşısını almaq üçün)
  - `Scroll` nümunə elementləri `.Item` istifadə edir, `.Card` ilə eyni ad daşımır
- `_.styl` və ya `demo/_.styl` fayllarında komponentlər arası `@import` qadağandır; asılı üslublar vahid şəkildə JS `import '../Other/_.js'` vasitəsilə avtomatik daxil edilir.

## 3. Qüsursuz maye şüşə dizaynının detalları

- Böyük ağ qutu qatlaşmasından imtina: məzmun birbaşa `Bg` axıcı kətan üzərində quruluşlanır, qalın ağ fonlu böyük panellərdən və tam enli ağ yuxarı zolaqdan qaçınılır.
- Açılan menyuda [Select](../../ui/Select/) komponentinin fərdiləşdirilmiş dumanlı şüşə qatı olan `.SelMenu` elementindən istifadə edin; brauzerin standart qara çərçivəli `<select>` menyusunu birbaşa açaraq ümumi vizual keyfiyyəti pozmaqdan çəkinin.
- Mobil cihazlar və hizalama detalları:
  - Axtarış pop-upındakı siyahı konteyneri `.CardLi` ilə yuxarıdakı giriş sahəsi `.SearchHead` sol və sağ kənar xətlərində sıfır səhv ilə hizalanır
  - Mobil cihazlarda axtarış pop-upı yuxarıya hizalanaraq proqram klaviaturasından yayınır, giriş sahəsinin şrift ölçüsü iOS-un avtomatik böyütməsinin qarşısını almaq üçün `16px`-dən kiçik olmamalıdır
  - Dar ekranda qəfəs avtomatik şəkildə tək sütuna yığılır, səhifənin `scrollWidth <= innerWidth` olmasını təmin edir

## 4. Stylus, şriftlər və resursların yazılması tələbləri

- Adi komponentlərdə və `demo/` qovluğundakı `.styl` fayllarında `font-family` təyin etmək qadağandır; saytdakı bütün onlayn dəyişən şriftlər [site.nt](../../site/site.nt) faylının `css:` sahəsi vasitəsilə vahid şəkildə daxil edilir (defolt olaraq `18s` şrift paketinin `t` sans-serif və `c` monoşriftli şriftləri yüklənir), [Bg](../../ui/Bg/) isə `@layer base` vasitəsilə ümumi şrifti, forma elementlərinin şrift irsiyyətini və `.Mono` monoşriftli alət sinfini vahid şəkildə təyin edir (monoşriftli göstərici və ya giriş sahələrində vahid şəkildə `Mono` sinfi əlavə edin, yaxud `<code>`/`<pre>` elementlərindən istifadə edin).
- Standart CSS xassələri yazılır, `-webkit-` prefiksləri əl ilə əlavə edilmir; piksel ölçüləri mümkün qədər tam ədəd `px` kimi götürülür.
- Stylus-da yalnız əsas mürəkkəbləndirmə və dəyişənlərdən istifadə olunur; fərdi funksiyalar və mürəkkəb qarışıqlar qadağandır.
- Komponent ikonları `ui/<Comp>/svg/` qovluğunda saxlanılır, `_.styl` faylında `./svg/xxx.svg` nisbi yolu ilə istinad edilir; `webc dl` və `webc pub` avtomatik şəkildə skan edir, daxili şəkildə yerləştirir və ya çıxararaq təkrarlanmaları aradan qaldırır.
