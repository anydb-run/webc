# webc

Minimal çərçivəsiz funksional veb komponentlər sistemi və qurma alətləri zənciri.

Hər komponentin mənbə kodu, üslubları, çoxdilli terminləri və önizləmə girişi ayrıca qovluqda saxlanılır; qurma mərhələsində heç bir npm asılılığı olmayan, birbaşa yüklənib dəyişdirilə və ya onlayn URL vasitəsilə `import` edilə bilən nativ ESM hasilatları dəstəklənir.

[oxc-parser](https://www.npmjs.com/package/oxc-parser) əsasında kompilyasiya mərhələsində `$i18n` çağırışlarını yenidən yazır; inkişaf zamanı düymə adına görə, yayımlanma zamanı massiv indeksinə görə söz götürür; dil dəyişdiriləndə səhifə yenidən yüklənmədən interfeys mətnləri yerində yenilənir.

İnkişaf mərhələsində terminlər komponentə görə ehtiyac əsasında yüklənir və isti yeniləmə dəstəklənir; ayrıca buraxılan paketlər və komponent nümayişləri müvafiq dil paketlərini ehtiyac əsasında gec yükləyir; bütün saytın əsas mətnləri dilə görə birləşdirilərək məzmun haş fayllarına çevrilir və seçmə olaraq obyekt yaddaşına yüklənir və ya lokal qovluğa yazılır.

## İnkişaf bələdçisi

- [Komponent inkişaf prosesi](./dev.md): dördqat təkrar istifadə arxitekturası, skelet yaratma, məntiqin yazılması və qəbul prosesi
- [Üslub və qüsursuz dizayn qaydaları](./styl.md): `Lg`/`Bg`/`Btn` əsas sistemi, sinif adlarındakı toqquşmaların qarşısının alınması və maye şüşə standartları
- [Nümayiş yazma və səhvəbaxma bələdçisi](./demo.md): arxa ucsuz önizləmə, ehtiyac əsasında çoxdillilik, isti yeniləmə və brauzer qəbulu yoxlama siyahısı
- [Kompilyasiya zamanı çoxdillilik və sənədləşdirmə standartları](./i18n.md): termin formatı, `$i18n` makrosu, dinamik məlumat mənbələrinin reaktiv yenilənməsi və tərcümə

## Quraşdırma

Komanda xətti alətini qlobal quraşdırın (əvvəlcə [Bun](https://bun.sh/) quraşdırılmalıdır):

```sh
bun i -g @webc.site/cli
```

Bu repozitoridə mənbə kodu üzrə inkişat apararkən asılılıqları quraşdırdıqdan sonra skript vasitəsilə tez işə salmaq olar:

```sh
bun i
bun dev
bun test
```

## İstifadə

Komponent yaradın, nümayiş saytını işə salın, müstəqil komponent paketini iki addımda qurun və istehlakçı layihəyə yükləyin:

```sh
# Yeni komponent skeleti yaradın
webc new Alert

# Bütün komponentlərin nümayiş saytını işə salın (brauzerdə http://127.0.0.1:3000 ünvanına daxil olun)
webc dev

# Tək komponentin təcrid olunmuş səhvəbaxmasını işə salın (brauzerdə http://127.0.0.1:3000 ünvanına daxil olun)
webc dev Copy

# Müstəqil statik nümayiş saytını qurun və lokal önizləyin (HTML + Islands + nümayiş üçün gec yüklənən dil paketləri)
webc site --preview

# Birinci addım: oxunaqlı, heç bir npm asılılığı olmayan yüklənə bilən komponenti dist/dl qovluğuna qurun
webc dl

# İkinci addım: dist/dl qovluğundan onlayn URL istinadları və npm buraxılışı üçün ikiqat paketi dist/pub qovluğuna qurun
webc pub

# CDN və ya lokal qovuqdan npm-sız komponentləri və onların asılılıqlarını ext/webc-ə yüklə (package.json dəyişdirilmir)
webc add Copy Toast
```

İkinci addımda hazırlanmış quruluş məhsulunu (təmiz stil komponentləri yalnız yan təsir kimi idxal edilir) brauzerdə və ya frontend kodunda onlayn URL vasitəsilə birbaşa idxal etmək də mümkündür：

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Paket strukturu

- [@webc.site/3d](../../pkg/3d/)：WGSL shader sıxışdırıcısı, Rspack yükləyicisi və WebGPU validasiya benchmark alətləri, ətraflı məlumat üçün [Üçölçülü alətlər sənədi](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): komanda xətti aləti; skelet yaratma, səhvəbaxma, tərcümə, iki addımlı qurma, heç bir npm asılılığı olmadan yükləmə və statik sayt paketləmə proseslərini birləşdirir
- [@webc.site/compile](../../pkg/compile/): `$i18n` abstrakt sintaksis ağacı kompilyatoru, idxal asılılıqları skaneri və `.nt` dil paketlərinin kompilyasiya yoxlayıcısı
- [@webc.site/pugc](../../pkg/pugc/)：Pug şablon kompilyatoru, server tərəfində HTML render funksiyaları və brauzer tərəfində artımlı DOM modulları yaradır
- [@webc.site/rsbuild](../../pkg/rsbuild/): Stylus yoxlamasını, ümumi başlanğıc faylı yaradıcısını və `$i18n` kompilyasiya çevirməsini birləşdirən [Rsbuild](https://rsbuild.dev/) plagini
- [@webc.site/site](../../pkg/site/): Pug və Markdown əsasında statik sayt və nümayiş alt-paketləmə mühərriki, ətraflı məlumat üçün [sayt qurma interfeysinə](../../pkg/site/i18n/zh/README.md) baxın

## Komponent qovluqları

- `ui/<modul_adı>/`: müstəqil şəkildə istinad edilə və yüklənə bilən bütün birinci dərəcəli modullar [ui/](../../ui/) altında birtəbəqəli şəkildə yerləşdirilir:
  - Təmiz JS alətləri (kiçik kamel adlandırma, məs. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) və s.): standart olaraq yalnız `_.js` və `i18n/<dil>/README.md` ehtiva edir (interaktiv sınaq tələb edən `dom` kimi modullar `demo/` qovluğunu da əlavə edə bilər), `_.styl` yoxdur
  - Əsas stil komponentləri (`style` sinfi, UpperCamelCase adlandırması): yalnız `_.styl` və heç bir JS ixracı olmayan yan təsir giriş faylı `_.js` (öz stilini və asılı olduğu əsas stilləri idxal edən) ehtiva edir, `import 'https://.../Load.js'` üsulu ilə birbaşa istinad olunur
  - İnteraktiv və tərtibat komponentləri (`ui` sinfi, UpperCamelCase adlandırması): `_.js`, `_.styl`, `i18n/<dil>/README.md` və `demo/` ehtiva edir, sırf funksiyadan ibarət montaj interfeysini ixrac edir
  - `i18n/<dil>/_.nt`: birtəbəqəli düz açar-deyər terminləri; [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) şablon interpolyasını dəstəkləyir
  - `demo/`: müstəqil önizləmə girişi və nümayişə xas `demo/i18n/<dil>/_.nt` terminləri; `dl`/`pub` komponent paketləri və əsas saytın dil paketləri qurularkən avtomatik təcrid olunur, ana səhifəyə daxil edilmir
- `site/`: komponent nümayiş saytının yığılma qatı, baxın [site/](../../site/); [site.nt](../../site/site.nt) və Pug şablonları əsasında bütün saytın skeletini və interaktiv adaları qurur

## Daxili komponentlər

### Əsas üslublar

- [Badge](../../ui/Badge/): maye şüşə nişan etiketləri
- [Bg](../../ui/Bg/): qüsursuz ipək yumşaq işıqlı kətan fonu
- [Btn](../../ui/Btn/): maye şüşə vahid düymə sistemi
- [DocGrid](../../ui/DocGrid/)：İki və üç sütunlu sənəd qəfəsi yerləşdirmə üslubları
- [Hero](../../ui/Hero/)：Adaptiv ana səhifə ilk ekran yerləşdirmə stilləri
- [Lg](../../ui/Lg/): maye şüşə əsas materialları və dizayn tokenləri
- [Load](../../ui/Load/): Təmiz CSS dairəvi yüklənmə animasiyası və yer tutucu konteyner

### İnteraktiv komponentlər

- [Bar](../../ui/Bar/): gecikdirilmiş göstərməli yuxarı yüklənmə proqres çubuğu
- [Back](../../ui/Back/): dairəvi dumanlı şüşə geri düyməsi
- [Box](../../ui/Box/): modal açılan qutu (maska, bağlama düyməsi və Esc ilə bağlanmanı dəstəkləyir)
- [BoxMd](../../ui/BoxMd/): pop-up pəncərədə çoxdilli Markdown sənədlərini göstərir
- [Auth](../../ui/Auth/): çoxlu hesab sessiyalarını idarə edir; e-poçt, mobil telefon, üçüncü tərəf girişi, qeydiyyat və şifrənin sıfırlanmasını tələb üzrə birləşdirir
- [Captcha](../../ui/Captcha/) Geri çağırma vasitəsilə Xingyun Feixing doğrulama koduna qoşulur, yerləşdirilmiş rejimi, pop-up pəncərəni və oflayn nümayiş rejimlərini dəstəkləyir
- [Captcha3d](../../ui/Captcha3d/) Doğrulama kodundakı kristal kürəni və zərrəcik naxışlarını çəkir
- [Card](../../ui/Card/): qüsursuz dumanlı şüşə kartları və siyahılar
- [CmdTab](../../ui/CmdTab/)：Komanda sətiri və quraşdırma mənbəyi sekmələrini dəyişdirmə konteyneri
- [Copy](../../ui/Copy/)：Bir kliklə kopyalamaq ikon düymə komponenti (baloncuk ipucu və avtomatik sıfırlama ilə)
- [Http404](../../ui/Http404/): interaktiv 404 səhifəsi və geri qayıtma keçidi təqdim edir
- [I18n](../../ui/I18n/)：Çoxdilli keçid düyməsi və virtual sürüşdürməli seçim pəncərəsi
- [Input](../../ui/Input/)：Üzən etiketli maye şüşə giriş sahəsi (RTL və xəta vəziyyətlərini dəstəkləyir)
- [InputCode](../../ui/InputCode/): təsdiq kodu göndərir və hesab üzrə təkrar göndərmə geri sayımını idarə edir
- [InputPassword](../../ui/InputPassword/): görünüşü və gizlədilməsi dəyişdirilə bilən şifrə giriş sahəsi
- [Menu](../../ui/Menu/)：Dumanlı şüşə yan panel naviqasiya menyusu
- [Nav](../../ui/Nav/)：Şəffaf üzən, səhifənin yuxarısına yapışan naviqasiya paneli
- [NavMenu](../../ui/NavMenu/)：Reaktiv yuxarı naviqasiya paneli və mobil çəkmə menyu
- [LinkMenu](../../ui/LinkMenu/) Üst paneldəki xarici keçidlər menyusu, platforma ikonlarını və tək keçidə birbaşa keçidi dəstəkləyir
- [Pop](../../ui/Pop/)：Yüngül şüşəvari üzən baloncuk ipucu komponenti
- [Scroll](../../ui/Scroll/)：Yüngül virtual üst-üstə sürüşdürmə çubuğu konteyneri
- [Search](../../ui/Search/)：Ümumi komanda paneli axtarış komponenti (dil dəyişikliyi zamanı səhifəni yeniləmədən yeniləməni dəstəkləyir)
- [DropMenu](../../ui/DropMenu/): üçbucaqlı düymə ilə açılan əməliyyat menyusu; klaviatura ilə idarəetməni və sürüşdürülə bilən konteyneri dəstəkləyir
- [DropChoice](../../ui/DropChoice/): sol tərəfdəki oxla cari seçimi göstərən tək seçimli açılan menyu
- [DropGrid](../../ui/DropGrid/): üçbucaqlı düymə ilə açılan, avtomatik düzülmüş ikon menyu
- [DropBar](../../ui/DropBar/): sətrin eninə sığmayan ikon düymələri menyuya yığır
- [Select](../../ui/Select/)：Maye şüşə açılan seçim aləti (seçimlərin dinamik yenilənməsini dəstəkləyir)
- [Side](../../ui/Side/)：Sol və sağa sürüşən dumanlı şüşə çəkmə paneli
- [Tab](../../ui/Tab/)：Sekmə dəyişmə komponenti (səlis içbucaqlı künclər, sekmələrin yenilənməsi və davamlılıq dəstəyi)
- [TagFilter](../../ui/TagFilter/): etiketlərə görə zaman xətti kartlarını süzür
- [Timeline](../../ui/Timeline/)：İllər üzrə qruplaşdırılmış bloq zaman xətti yan paneli və mobil çəkmə menyu
- [Toast](../../ui/Toast/)：Üst-üstə yığılan yüngül mesaj zolağı (adi və xəta vəziyyətlərini dəstəkləyir)
- [Toc](../../ui/Toc/)：Mətnlə birlikdə sürüşən və vurğulanan üzən məzmun siyahısı paneli

### Məzmun tərtibatı

- [Code](../../ui/Code/)：Açıq rəngli kod nümayiş konteyneri və bir kliklə kopyalama
- [H1](../../ui/H1/)：Mərkəzləşdirilmiş metal rəng keçidli başlıq
- [Md](../../ui/Md/)：Yüngül və təhlükəsiz Markdown render komponenti (hidratlaşdırılmış kod bloklarında kopyalama düyməsi ilə)
- [O](../../ui/O/)：Mavi dairəvi bölmə altbaşlığı

### Üçölçülü aktivlər

- [Logo3d](../../ui/Logo3d/)：Rasmiyyət saytın ana səhifəsində üçölçülü loqo; giriş skəu, sıçrayıcı hover və kliklə yenidən oynatma dəstəyi
- [Stage3d](../../ui/Stage3d/)：Üçölçülü kanvas və statik ehtiyat şəklini dəyişdirmə konteyneri
- [Text3d](../../ui/Text3d/)：Köp dilli üçölçülü mətn renderlanması
- [TextReveal](../../ui/TextReveal/)：Hər hərfə və hər sözlə görünmə animasiyası
- [Word3d](../../ui/Word3d/)：İkonla sinxronlaşmış üçölçülü söz nişanı

### Təkcə JS alətləri

- [$i18n](../../ui/$i18n/): dil paketlərini yükləyir, dili dəyişir və söz dəyişikliklərinə abunə olur, ətraflı məlumat üçün [çoxdilli iş zamanı](../../ui/$i18n/i18n/zh/README.md) sənədinə baxın.

- [dom](../../ui/dom/): düyünləri, hadisələri və silinmə funksiyalarını təkrar istifadə edir
- [ease](../../ui/ease/)：Animasiya irəliləyişi, interpolasiya və easing funksiyaları
- [key](../../ui/key/)：Klaviatura giriş vəziyyətinin müəyyənləşdirilməsi və əlçatanlıq üçün işə salma
- [lazyMount](../../ui/lazyMount/)：Kəsişmə baxış zonasında yüksək resurs tələb edən nümayiş və ya modulların gecikdirilmiş yerləşdirilməsi
- [link](../../ui/link/)：Eyni domenli keçidlərin bloklanması və xarici keçidlər üçün `_blank` işarələnməsi
- [markdown](../../ui/markdown/)：Requlyar ifadəsiz vəziyyət maşını Markdown ayırıcısı və təhlükəsizlik filtri
- [math](../../ui/math/)：Tələb üzrə yüklənən requlyar ifadəsiz TeX-dən MathML-yə kompilyator
- [net](../../ui/net/): saytın API prefiksini, ötürmə funksiyalarını və HTTP xəta geri çağırışlarını konfiqurasiya edir
- [outTap](../../ui/outTap/)：Elementin xaric
- [router](../../ui/router/): müştəri tərəfli marşrutlaşdırmanı, səhifə yüklənməsini və görünüş dəyişikliklərini idarə edir
- [rx](../../ui/rx/): Minimal reaktiv dəyər konteyneri və törəmə abonəliklər
- [scrollHide](../../ui/scrollHide/): Aşağı sürüşdürdə gizlədir, yuxarı sürüşdürdə göstərir
- [scrollSpy](../../ui/scrollSpy/): Sənəd başlıqlarının mövqeyini sürüşmə zamanı izləyir
- [store](../../ui/store/): Lokal daimi açar-dəyər oxuma və yazma
- [textFit](../../ui/textFit/)：Ekran-ətdi kanvas ölçməsi və dinamik proqramlaşdırmaya əsaslanan font ölçüsü uyğunlaşması
- [textSegment](../../ui/textSegment/)：Sözlərə və qrafemalara görə mətnin parçalanması
- [wgpu](../../ui/wgpu/)：Yüngül WebGPU runtime primitivləri və ortaq shader parçaları

## Test və yoxlama

Repozitoriyanın kök qovluğunda `bun test` əmrini işə salmaqla bütün test dəstini icra etmək olar; əhatə dairəsi:

- `$i18n`-in kompilyasiya zamanı yenidən yazılması, asılılıqların skan edilməsi, `demo/` daxilində sözlük sərhədlərinin təcridi və `.nt` yoxlaması
- Başsız komponentlərin işləmə zamanı aləti, sıfır düzgün ifadəli Markdown/MathML ayırdedicisi və çoxdilli realvaxt keçidi
- İki addımlı yayım quruluşu (`dl` -> `pub` -> `add`), CLI axını və müstəqil statik göstəriş saytı quruluşu

## Tərcümə konfiqurasiyası

`webc tran` əmrini işə saldıqda və ya quruluş əmrinə `--tran` parametri ötürüldükdə, [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) vasitəsilə `.nt` sözlük maddələri və sənədlər tərcümə olunur.

Repozitoriyanın kök qovluğundakı [i18n.nt](../../i18n.nt) nümunəsi:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: Tərcümə üçün skan ediləcək qovluqların qeyri-müəyyən simvollar ifadəsi
- `from`: Mənbə dilinin kodu
- `to`: Hədəf dillərin kodları siyahısı; göstərilmədikdə alət daxilindəki bütün hədəf dillərə tərcümə olunur

Hər alt paketin interfeys izahları və komanda sətirinin tam parametr siyahısı üçün [CLI sənədinə](../../pkg/cli/i18n/zh/README.md) baxın.
