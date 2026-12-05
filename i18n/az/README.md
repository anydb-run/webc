# webc

Web və Lynx platformaları üzərində çərçivəsiz funksional komponent sistemi və build alət zənciri.

Hər komponent mənbə kodunu, stilləri, çoxdilli girişləri və önizləmə daxili girişini müstəqil qovuqda saxlayır; build mərhələsi sıfır npm asılılığı olan, birbaşa yüklənib düzəldilə bilən və ya onlayn URL-dən `import` edilə bilən nativ ESM məhsullarını çıxarmağı dəstəkləyir.

[oxc-parser](https://www.npmjs.com/package/oxc-parser) əsaslı olaraq, `$i18n` çağırışları kompilasiya zamanı mövqə indeksinə görə dil paketinə çıxaraşına çevrilir; dil dəyişdikdə interfeys mətnləri səhifəni yenidən yükləmədən yerindəcə tazeləşdirilir.

İnkişaf dövründə girişlər komponentə görə tələb üzrə yüklənir və isti yeniləmə dəstəklənir; müstəqil buraxılış paketləri komponentə görə uyğun dilləri tələb üzrə yükləyir; bütün saytın buildi dillərə görə məzmun hash fayllarına birləşdirilir, istəyə görə obyektlər saxlamaçısına yüklənə və ya lokal qovuğa yazıla bilər.

## Quraşdırma

Komut sətiri alətini qlobal quraşdırın ([Bun](https://bun.sh/) əvvəlcədən quraşdırılmalıdır):

```sh
bun i -g @webc.site/cli
```

## İstifadə

Komponent yaratmaq, göstəriş saytının önizləməsini başlatmaq, iki mərhələli müstəqil komponent paketinin buildini aparmaq və istehlakçı layihəyə yükləmək:

```sh
# Yeni komponent iskeleti yarat
webc new Alert

# Bütün komponentlərin göstəriş saytının önizləməsini başlat
webc dev

# Tək komponent üçün izolasiyalı debugı başlat (Lynx debug axını seçilə bilər)
webc dev Copy --lynx

# Birinci addım: oxunaqlı, sıfır npm asılılığı olan yüklənə bilən komponenti dist/dl qovuğuna build et
webc dl

# İkinci addım: dist/dl-dən onlayn URL istinadı və npm buraxışı üçün qatlamalı paketi dist/pub qovuğuna build et
webc pub

# CDN-dən və ya lokal qovuqdən sıfır npm ilə komponenti və asılılıqlarını src/ui qovuğuna yüklə (package.json dəyişdirilmir)
webc add Copy Toast -o src/ui

# Bütün saytın istehsal resurslarını və məzmun hash dil paketlərini build et
webc build --target all
```

Onlayn URL vasitəsilə ikinci mərhələnin build məhsullarını birbaşa brauzerdə və ya front-end kodunda idxal etmək də mümkündür:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Paket strukturu

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): komut sətiri aləti; iskelet, debug, tərcümə, iki mərhələli build, sıfır npm yükləmə və bütün sayt paketləşdirmə axınlarını inteqrasiya edir
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): `$i18n` abstrakt sintaks ağacı kompilyatoru, idxal asılılıqları skaneri və `.nt` dil paketinin kompilasiya yoxlayıcısı
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): çoxdilli vəziyyət idarəetməsi, qlobal instanslararası bar, tab-lararası yayın və iki uc üçün iş vaxtı yükləyici
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): Web və [Lynx](https://lynxjs.org/) build konfiqurasiyalarını birləşdirən [Rsbuild](https://rsbuild.dev/) plugin və göstəriş sayt middleware
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): brauzer nativ düyü əməliyyatları, stil ineksiyası, hadisə əlaqəsi, bufer və virtual skroll barı primitivləri
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): Lynx Element PAPI əsaslı iki uca uyğunlaşdırılmış düyü primitivləri və əsas-fond ikili xətt körpüsü
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): minimal təmiz funksiya reaktiv dəyər konteyneri və törəmə abunəlik primitivləri

## Komponent qovuğu

Hər komponent `ui/<komponent_adı>/` altındadır və bütün iş vaxtı və sənəd resurslarını özündə ehtiva edir:

- `_.js`: komponentin əsas daxili girişi, montaj funksiyasını ixrac edir `(dom, ...args) => unmount`
- `_.styl`: [Stylus](https://stylus-lang.com/) stilləri, komponentin kök sinif adının diapazonu altında yazılır, komplementlər arası `@import` edilmir
- `i18n/<dil>/_.nt`: tək səviyyəli düz açar-dəyər girişləri, [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) şablon interpolasiyasını dəstəkləyir
- `i18n/<dil>/README.md`: komponentin təsviri sənədi, birinci sətirdəki başlıq göstəriş saytının indeks xülasəsi üçün istifadə olunur
- `demo/`: müstəqil önizləmə girişi, müstəqil yükləmə paketinin buildi zamanı avtomatik ignora edilir

## Daxili komponentlər

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): etiket və çoxsətirlı təsvirli konteyner kartı
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): tək kliklə kopyalama düyməsi, vəziyyət göstərişi və avtomatik bərpa ilə
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): aşağıdan açılan dil seçicisi
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): platformalararası fərdiləşdirilmiş sürgü skroll barı konteyneri
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): vəziyyət keçidi vuruq paneli
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): yuxarıda yüngül bildiriş; avtomatik bağlanma, növbə əvəzetməsi və Esc ilə çıxışı dəstəkləyir

## Tərcümə konfiqurasiyası

`webc tran` icra etdikdə və ya build əmrinə `--tran` keçirdikdə, `.nt` girişləri və sənədlər [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) vasitəsilə tərcümə olunur.

Repozitoriya kök qovuğunda `i18n.nt` nümunəsi:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: skan və tərcümə üçün qovucun wildcard təyinatı
- `from`: mənbə dil kodu
- `to`: məqsəd dil kodları siyahısı; keçirilmədikdə alətin daxili bütün məqsəd dillərinə tərcümə olunur

Hər alt paketin interfeys təsviri və komut sətirinin tam parameter siyahısı üçün bax: [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) sənədi.
