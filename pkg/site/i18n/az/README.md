# Sayt quruluşu interfeysi

Markdown sənədlərini və komponent nümunələrini çoxdilli statik sayta və ya oflayn tətbiqə çevirin. Onlayn sayt əvvəlcədən render edilmiş səhifələr, tələb üzrə yüklənən interaktiv komponentlər, model tərəfindən oxuna bilən sənəd indeksləri və sıxılmış sayt xəritəsi təqdim edir.

`@webc.site/site` modulundan `init` funksiyasını idxal edib layihənin kök kataloqunu ötürün. Hər `init(cwd)` çağırışı ayrıca tapşırıq yaradır. Tələb olunduqda `setXxx` metodlarını çağırın, sonra `await job.build()` icra edin. Varsayılan olaraq `site/site.nt` faylı oxunur və quruluş rejimi `page` olur. Bütün ayar metodları cari tapşırığı qaytarır və zəncirvari çağırılmağa imkan verir.

## İstifadə

Nümunə [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js) faylından götürülüb:

```js
import { init } from '@webc.site/site'

// Tərcümə və tarix yazma olmadan statik səhifə çıxarışı qurun
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Tapşırıq metodları

### Giriş və quruluş rejimi

- `init(cwd = process.cwd())` ayrıca quruluş tapşırığı yaradır.
- `setConf(path)` sayt konfiqurasiya faylını müəyyənləşdirir; göstərilmədikdə `site/site.nt` oxunur.
- `setSiteDir(dir)` sayt kataloqunu müəyyənləşdirir, varsayılan dəyər `site`-dir.
- `setUiDir(dir)` komponentlər kataloqunu müəyyən edir; standart dəyər `ui`-dir.
- `setFromLang(lang)` mənbə dili müəyyənləşdirir; göstərilmədikdə konfiqurasiyadakı `from` və ya `zh` istifadə olunur.
- `setMode(mode)` `page`, `app` və ya `s3` rejimlərindən birini seçir, varsayılan `page`-dir.
- `setOut(dir)` `page` və `app` üçün çıxış kök qovluğunu təyin edir. Qurulmadan əvvəl müvafiq `<out>/<mode>` təmizlənir. S3 rejimi çıxış qovluqlarını yaratmır və təmizləmir.
- `setCacheDir(dir)` önbellek kök kataloqunu müəyyənləşdirir, varsayılan dəyər `.cache/webc-site`-dir.
- `setImportmap(enable = true)` konfiqurasiyadakı idxal xəritələrindən istifadənin idarə edilməsini təmin edir, varsayılan olaraq aktivdir.
- `setExtensionless(enable)` statik resursların uzantılarının silinməsini idarə edir; göstərilmədikdə konfiqurasiyadakı dəyər istifadə olunur, `s3` rejimində isə varsayılan olaraq silinir.
- `setTran(enable)` qurulmadan əvvəl tərcümə callback-inin çağrılıb-çağırılmayacağını idarə edir. S3 rejimi tərcüməni defolt olaraq keçirir, digər rejimlər konfiqurasiyadakı `tran`-ı oxuyur.
- `setWriteHistory(enable = true)` səhifə tarixçəsinin yazılıb-yazılmayacağını idarə edir. S3 rejimi həmişə yalnız oxuna bilən tarixçə rejimində işləyir.

### Statik resurslar

- `setCdnOut(dir)` yerli qurulum üçün resurs çıxış qovluğunu təyin edir.
- `setCdnPrefix(prefix)` resurs ünvanlarının ön şəklini təyin edir və sonuna sətir işarəsi əlavə edir.
- `setSuffix(suffix)` vahid uzantı təyin edir; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` və `setBinSuffix` metodları müvafiq resurs növləri üçün bu dəyəri ayrıca əvəz edir.
- `setEmit(emit)` statik resursların yazılmasını fərdiləşdirir. Callback `(buf, kind, ext, hash)` qəbul edir və resurs açarını qaytarır. Markdown açarları `.md` sonluğunu saxlamalıdır.
- `setS3Hooks(false)` iki obekt qrupunu xarici publikatorun idarəçiliyinə keçirir, konfiqurasiyadakı publikasiya geri çağırışlarını atlayır.
- `setConcurrency(n = 16)` xüsusi resursların yazma geri çağırışları üçün paralellik sayını məhdudlaşdırır. Daxili yaddaş və disk yazmaları birbaşa icra olunur.

### Önizləmə və geri çağırışlar

- `setPreview(enable)` quruluşdan sonra lokal önizləmə xidmətini işə salır.
- `setHost(host)` və `setPort(port)` önizləmənin dinlədiyi ünvanı və portu təyin edir; göstərilmədikdə konfiqurasiyadakı `preview.host` və `preview.port` istifadə olunur.
- `setTranslate(translate)` tərcümə funksiyasını qeydiyyatdan keçirir. Tərcümə aktivləşdirildikdə quruluşdan əvvəl `translate(conf)` çağırılır.
- `setPublish(publish)` komponentlərin yayımlanması funksiyasını qeydiyyatdan keçirir. `page` rejimində `publish(conf, cacheDir, version)` çağırılır.

## Quruluş nəticələri

`await job.build()` cari quruluşun xülasəsini qaytarır:

- `mode`: cari quruluş rejimi.
- `page` və `app` `out_dir` və `cdn_out_dir` qaytarır.
- S3 rejimi `s3: [assets, pages]` qaytarır. Hər ikisi `Map<obekt açarı, [Buffer, MIME tipi]>`-dir, müvafiq olaraq müstəqil resurs domeni və əsas sayt üçün nəzərdə tutulub. Ana səhifə açarı `index.html`-dir, dil ana səhifələri və sənəd açarları isə `zh`, `zh/doc/dev` formasındadır, tipi `text/html; charset=utf-8`-dir.
- `comp_li`: quruluşa cəlb olunan komponentlərin adları siyahısı.
- `lang_li`: dil menyu sırasına görə düzülən bu saytın dil siyahısı.
- `route_li`: səhifə çıxış yolları siyahısı; dil ön şəkilləri daxil edilmir.
- `lang_hash_li`: hər dil üçün `[i18n_hash, data_hash]` resurs həşt siyahısı.
- `pfx_li`: `[asset, data, i18n, font]` dörd növ resursun ön şəkilləri.
- `font_math_key`: düstur ehtiva edən səhifələr üçün istifadə olunan riyazi şrift ünvanı; düstur yoxdursa, boş sətirdir.
- `emit_cnt` və `dedup_cnt`: yazılan və təkrarları silindikdən sonra qalan resursların sayı.
- `page_count`: dil nüsxələri və yönləndirmə səhifələri nəzərə alınmadan standart səhifələrin sayı.
- `any_math`: riyazi şrift yükləməyi tələb edən səhifələrin mövcudluğu.
- `favicon_generated`: sayt ikonunun bu dəfə yenidən yaradılıb-yaradılmadığı.
- Önizləmə aktivləşdirildikdə əlavə olaraq `url` və `server` qaytarılır; xidməti `server.stop()` ilə dayandırın.

## Sayt konfiqurasiyası

Varsayılan konfiqurasiya `site/site.nt` faylından gəlir. Əsas sahələr:

```nt
url: https://webc.site
name: WebC
author: WebC
from: zh

lang:
  default: en
  order:
    - en
    - zh
out: dist/site
tran: false
li:
  github: https://github.com/anydb-run/webc
  atomgit: https://atomgit.com/anydb/webc

doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

math:
  font: https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/
  ext_blank: true

favicon:
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` saytın kök ünvanıdır; `name` və `author` səhifə meta məlumatları üçün istifadə olunur.
- `from` mənbə dilini müəyyən edir. Qurucu həmin dilin kataloqundan səhifələri aşkar edir, yayım vəziyyətini oxuyur və orijinal mətnin dəyişdirilmə vaxtını qeydə alır.
- `lang.default` ziyarətçinin uyğun dilinin olmadığı hallarda tətbiq olunan dili müəyyən edir; standart dəyəri `en`-dir və saytın dil siyahısında qeyd olunmalıdır. Dil önfixi olmayan səhifəyə müraciət edildikdə əvvəlcə saxlanmış seçimlə, sonra brauzerin dili ilə uyğunlaşdırılır, nəhayət isə `lang.default` istifadə olunur.
- `lang.order` siyahının ardıcıllığına görə üstün tutulan dilləri müəyyən edir. Yuxarıdakı nümunədə ingiliscə və sadələşdirilmiş Çin dilinə üstünlük verilir; eyni dil yalnız bir dəfə qeyd oluna bilər, aktiv olmayan dillər keçirilir.
- Qalan dillər daxili ardıcıllıqla sıralanır, fərdi dillər isə koda görə sona yerləşdirilir. `lang.order` atlandıqda bütün dillər daxili ardıcıllıqdan istifadə edir. Qurucu birbaşa sıralanmış `LANG_LI` yaradır; sıralama `lang.default`-i dəyişdirmir.
- `out` çıxışın kök kataloqunu müəyyən edir.
- `li` Üst panelin xarici keçidlərini yazılış sırasına uyğun quraşdırır. Açarın adı kiçik hərflə başlayır və kiçik hərflər, rəqəmlər, tirelər və alt xətlər ehtiva edə bilər; bu, [LinkMenu](https://webc.site/zh/ui/LinkMenu) komponentinin ikon sinfi adına uyğundur. Dəyər tam HTTP və ya HTTPS ünvanı olmalıdır. Boş buraxıldıqda giriş gizlədilir, yalnız bir element olduqda isə keçid birbaşa açılır.
- Şablonlar, lüğətlər, giriş faylları və tarixçə sayt kataloqunda müvafiq olaraq `pug/`, `i18n/`, `entry/` və `history.csv` yerləşir.
- `doc_comp` Markdown sənədlərində istifadə olunan komponentləri müəyyənləşdirir, varsayılan olaraq `Code`, `H1`, `Md` və `O`-dur.
- `css` ümumi üslub sənədlərinin siyahısıdır və `app` rejimində nəzərə alınmır.
- `math.font` formulalı səhifələrdə yüklənən şrift üslub cədvəlidir; `md` sənəd keçidlərini, məzmunu və şəkillərin əsas ünvanını eləcə də xarici keçidlərin yeni pəncərədə açılma davranışını idarə edir.
- `favicon` sayt ikonasının mənbə faylını, fon rəngini, boşluqları, adını və mövzu rəngini idarə edir; `app` rejimində ikona yaradılmır.
- `preview.host` və `preview.port` önizləmə xidmətinin standart dəyərləridir.
- Standart olaraq 404 səhifəsi daxili `pug/404.pug` və `view/http404.js` vasitəsilə render edilir; yerli `site/pug/404.pug` və ya `site/view/http404.js` ilə əvəzləmək olar, eləcə də `site.nt`-də `not_found: false` təyin edərək söndürmək mümkündür.

### Hədəf konfiqurasiyası və yayımlama

`page`, `app`, `s3` hissələri uyğun modların konfiqurasiyasını əhatə edir; sayt qovuğundakı `publish.js` faylı müəyyənən `{ page, app, s3 }` obyektini eksport edir və bu, uyğun hədəf konfiqurasiyaya birləşdirilir.

- `prefix` statik resursların ünvan prefiksini təyin edir; `page` üçün standart dəyər `/a/`-dır, `s3` üçün isə saytla eyni mənşəli olmayan ünvan mütləq təyin edilməlidir.
- `cdn_out` yerli resurs qovluğunu təyin edir, yalnız yerli çıxışda istifadə olunur. `suffix` resurs sonluğunu təyin edir. Markdown həmişə `.md` saxlayır.
- `extensionless` resurs sonluğunun silinib-silinməyəcəyini idarə edir.
- `importmap` xarici asılılıqların xəritələnməsini təyin edir. Həm adlar, həm də ünvanlar ya `/` ilə bitməli, ya da heç biri `/` ilə bitməməlidir. `app` rejimində bütün asılılıqlar əvvəlcədən qablaşdırılmalı və idxal xəritəsi saxlanılmamalıdır.
- `publish.js`-də `s3.publish(assets, pages)` konfiqurasiya olunur. Quruç yaddaşda tam siyahını toplayır, publikasiya geri çağırışlarının tamamlanmasını gözləyir. Hər iki obekt qrupu yola görə açar, qiymətləri isə `[Buffer, MIME tipi]` şəklindədir. Geri çağırış konfiqurasiya edilməyibsə, yalnız qurma aparılır.
- S3 dillərə görə HTML yaradır və sıxışdırır. Çoxdilli linklər sayt xaritasına yazılır.
- İlk ekranın qrafikası [wait.svg](../../src/svg/wait.svg) sənədində saxlanılır. Qurulma zamanı yalnız bir SVG nüsxəsi daxili yerləşdirilir; `.W:before` və `.W:after` eyni `data:` ünvanını paylaşır, ona görə əlavə şəkil sorğusu tələb olunmur. İki halqa fərqli sürətlərlə fırlanaraq daxili kənardan axın effekti yaradır. Qrafikanın dəyişdirilməsi ondan istifadə edən bütün HTML sənədlərinə təsir edir.
- Sabit giriş nöqtəsi `/B.js` əvvəlcə import xaritaməsini qeydə alır, sonra stili və modul skriptlərini eyni anda yükləyir. Bütün sorğular tamamlandıqda `body`-dən `W` sinifi kaldırılır. Sistemdə hərəkət effektlərinin azaldılması təyin edilibsə qrafik dayanıq qalır, skriplər deaktiv olduqda statik mətn birbaşa göstərilir.
- Yayım zamanı obyektin növünə uyğun olaraq `Content-Type` təyin edin. Əvvəlcə həş resursunu yükləyin. İlk qoşulma zamanı əvvəlcə `B.js` faylını, sonra adi səhifəni və ana səhifəni yazın. Sonrakı yayımlarda ana səhifədən sonra `B.js` faylına keçin. `/B.js` üçün `Cache-Control: no-store` təyin edin və CDN ilə server iş axınlarının önbellekləməni keçməsini təmin edin.
- `webc site s3 --preview` səhifələri və statik resursları birbaşa yaddaşdan təqdim edir, publikasiya geri çağırışlarını atlayır. Kök yolundan başqa, sonunda slash olan ünvanlar slashsız ünvana 301 ilə yönləndirilir, sorğu parametrləri saxlanılır.

### Naviqasiya və marşrutlaşdırma

`nav` naviqasiya maddələrini müəyyən edir; hər maddə `key`, `href` və seçilib `match` sahələrindən ibarətdir. `key` tərcümə açarına, `href` hədəf səhifənin çıxış yoluna, `match` isə cari maddənin vurğulanıb-vurğulanmamasını müəyyənləşdirməyə xidmət edir.

`route` səhifələrin mənbəyini və çıxışını müəyyən edir; hər maddənin sahələri aşağıdakı kimidir:

- `src`: mənbə fayl şablonu; `{lang}`, `{name}` və `{path}` dəyişənlərini dəstəkləyir. Göstərilmədikdə yalnız çıxışı olan səhifə hesab olunur.
- `out`: çıxış yolu şablonu; `src` ilə eyni yer tutan dəyişənlərdən istifadə edilə bilər.
- `view`: renderləmə görünüşünün adı; standart olaraq `doc`-dur.
- `ignore`: nəzərə alınmayacaq fayl adları və ya nisbi yollar siyahısı.
- `rss`: `true` olaraq təyin edildikdə standart RSS əlavə edilir; kanal adı da göstərilə bilər.
- `back`: geri dönüş hədəfi; `out`, tərcümə açarı `label` və `mode` (`all` və ya `mob`) sahələrindən ibarətdir.
- `href_base`, `dir_base` və `img_base` sənəd keçidlərinin, məzmunun və şəkillərin əsas ünvanlarını əvəz edir.
- `ext_blank`: xarici keçidlərin yeni pəncərədə açılıb-açılmayacağını əvəz edir.

Səhifələr çıxış yolu üzrə sabit sıralanır; eyni çıxış üçün yalnız ilk uyğun mənbə saxlanılır.

- Yayın modları (`page`, `app`, `s3`): mənbə başlığında `publish: false` təyin edildikdə bütün marşrut atlanır və komponent kataloqundan, demo lüğətindən, çoxdilli indekstdən və çıxış məhsullarından tam istisna edilir. Yayın olunmuş səhifələr üçün bütün hədəf dil tərcümələri hazır olmalıdır; tərcümənin əskik olması, boş olması və ya ayrıca təslak kimi qeyd edilməsi halında, yayımlanma qovuğunun təmizlənməsindən əvvəl quruluş dayanır və xəta məlumatlarını ümumiləşdirib bildirir. Quruluştan əvvəl dil paketləri və lüğət çatışmazlıqları da yoxlanılır.
- İstifadə modu (`webc dev`): `publish: false` işarələnmiş səhifələr və komponentlər hələ də qısa mətni, əsas məzmunu və demo nümayişini göstərir, kartlarda və başlıqlarda «Yayınlanmayıb» etiketi qoyulur, lakin `llms.txt`, `sitemap.xml` və RSS-ə daxil olmur. Əskik tərcümələr mövcud dillərdən baxılmağa mane olmır; tərcümə olunmamış sənəd və ya blog dil marşrutuna müraciət edildikdə 404 qaytarılır.

## Çoxdilli indeks

`site.nt` faylında `url` parametrini rəsmi saytın tam ünvanına, məsələn, `https://webc.site` şəklində qurun. `page` və `s3` rejimlərinin hər ikisi əsas saytda dil indeksini və sayt xəritəsini dərc edir. İnkişaf serveri `page` yollarından istifadə edir. Oflayn tətbiq yalnız `index.html` və `app.js` fayllarını çıxarır.

- `/llms.txt` indekstin girişlərini dillər üzrə siyahılayır; standart ziyarət dili ilk yerdə göstərilir.
- `/zh/llms.txt` sənədlər, bloqlar və komponentlər qruplarına görə başlıqları, qısa təsvirləri və Markdown ünvanlarını siyahılayır. Digər dillərdə `zh` müvafiq dil kodu ilə əvəz olunur.
- `/sitemap.xml` axtarış sistemlərinə təqdim olunan ümumi indekstdir. Hər dil üçün proses `/zh/sitemap.xml.gz` kimi fayldan başlayır; URL sayı 50,000-i və ya açıldıqdan sonra ölçüsü 50 MiB-i keçdikdə `sitemap-2.xml.gz` kimi əlavə hissələr yaradılır. Yerləşdirmə zamanı gzip faylları olduğu kimi təqdim edilməli, yenidən sıxışdırılmamalıdır.
- Hər bir sitemap qeydi yalnız kanonik veb ünvanlarını əhatə edir; əlçatan tərcümələr və `lang.default`-a işarə edən `x-default` qeyd olunur. Mətnin tarixçəsi mövcud olduqda `lastmod` yazılır; tərcümələrin müstəqil redaktə tarixçəsi olmadığından bu sahə buraxılır.

### Markdown mətni

Mətn yalnız mənbə faylı olan səhifələrdən ixrac edilir. Qurulma zamanı başlıqdakı metaməlumatlar silinir, anbara aid fayllar və şəkillər isə `md` üçün əsas ünvanı yenidən istifadə edir.

- `page` birbaşa `/zh/index.md`, `/zh/doc/dev.md` və digər faylları təqdim edir. Mətnlər bu yollar vasitəsilə bir-biri ilə keçid yarada bilər.
- S3 rejimi mətni resurs məcmusuna yerləşdirir, açar adı `<hash>.md`, tipi isə `text/markdown; charset=utf-8`-dir. Quruç əvvəlcə mətn ünvanını müəyyən edir, sonra bu ünvanı istinad edən səhifələri və indeksləri yaradır.
- `s3` rejimində mətn daxilindəki sənədlər arasındakı keçidlər müvafiq dildəki veb-səhifələrə yönəlir; bununla da iki sənədin fayl adlarının bir-birindən asılı olması qarşısı alınır. Veb-səhifə hazırkı versiyanın Markdown ünvanını təqdim edir.

Veb-səhifələr `rel="describedby"` vasitəsilə dil indeksinə, `rel="alternate" type="text/markdown"` vasitəsilə isə əsas mətnə istiqamətlənir. Səhifə və ya dil dəyişdirildikdə standartlaşdırılmış ünvan, dillərarası keçidlər, paylaşım xülasəsi və struktur verilənlər sinxron yenilənir. 404 səhifəsi `noindex` kimi işarələnir.

Format üçün [llms.txt təklifinə](https://llmstxt.org/), [Sayt xəritəsi protokoluna](https://www.sitemaps.org/protocol.html) və [Google-un çoxdilli veb-səhifələr bələdçisinə](https://developers.google.com/search/docs/specialty/international/localized-versions) baxın.

## Açıq fayllar

Layihə kök qovluğundakı `public/` saytın kök yoluna uyğun gəlir. İnkişaf zamanı faylları Rsbuild təmin edir, `page` onları çıxış qovluğuna köçürür, S3 rejimi isə onları əsas sayt obyektlər kolleksiyasına oxuyur. Oflayn tətbiqlər bu faylları ehtiva etmir.

- Saytın simvolu sayt qovluğundakı `logo.svg`-ni oxuyur. Yerli qurulum mənbə faylını `public/favicon.svg` kimi kopyalayır. S3 rejimi yaddaşda eyniadlı obyektlər yaradır. Hər iki rejim `favicon.ico`, PNG və tətbiq manifesti yaradır. Brauzer vərəq simvolunu `/favicon.ico`-dan oxuyur.
- İnkişaf serveri ikona mənbə fayllarını izləyir. Fayl saxlanıldıqda ikona avtomatik yenidən yaradılır və səhifənin yenilənməsi bildirilir. SVG müvəqqəti emal edilə bilmirsə əvvəlki ikona saxlanılır, düzəlişdən sonra yeniləmə davam etdirilir.
- Tətbiq manifesti 192 və 512 piksellik ölçülər üçün müvafiq olaraq şəffaf və kəsilə bilən ikonalar təmin edir. Kəsilə bilən ikonalar və Apple təmas ikonası fon rəngi kimi `favicon.bg` istifadə edir. `favicon.pad` 64 vahidlik kətanın hər tərəfindəki boşluğu ifadə edir, standart dəyər 12-dir. Kəsilə bilən ikonada ən azı 14 boşluq saxlanılmalıdır ki, kvadrat naxışın dörd küncü də [dəyirmi təhlükəsizlik zonası](https://www.w3.org/TR/appmanifest/#icon-masks) daxilində qalsın.
- İkona mənbə fayllarını, sayt konfiqurasiyasını və əl ilə idarə olunan açıq faylları commit edin. `public/` altında avtomatik yaradılan ikonalar və tətbiq manifesti commit edilməməlidir; fayl adları üçün proyektdəki `.gitignore` faylına baxın.
- İlk işəsalma zamanı çatışmayan `robots.txt` yaradılır, sonrakı dəfələrdə isə əl ilə edilmiş dəyişikliklər saxlanılır. Domen dəyişdikdə oradakı sayt xəritəsinin ünvanı da yenilənməlidir.
- Domen təsdiq fayllarını `public/` kataloquna yerləşdirmək olar. Sayt xəritəsi və RSS marşrutlara əsasən yaradıldığı üçün əl ilə idarəetməyə ehtiyac yoxdur.

## Köməkçi ixracatlar

Yol üzrə idxal zamanı aşağıdakı quruluş köməkçi interfeysləri də mövcud edilir:

- `@webc.site/site/conf.js` faylındakı `confLoad(options)`: parametrlərə `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` və `importmap` daxildir; standartlaşdırılmış sayt konfiqurasiyasını qaytarır.
- `@webc.site/site/dev.js` standart olaraq inkişaf serverini işə salan funksiyayı ixrac edir; parametrlərə `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` və `host` daxildir.
- `@webc.site/site/route.js` faylındakı `routeScan(conf)`: `{ comp_li, lang_li, page_li, draft_comp_li }` qaytarır.
- `@webc.site/site/public.js` faylındakı `publicCopy({ public_dir, out_dir, worker_file })` açıq faylları kopyalayır və Service Worker qurur; `faviconWatch(conf, cache_dir, reload)` isə ikona mənbə fayllarını izləyir.
- `@webc.site/site/history.js` faylındakı `historyRead(csv_path)` səhifə tarixini oxuyur, `historySync(csv_path, item_li, cwd, now_iso?)` isə tarixi birləşdirib yazır.
- [Komanda sətiri aləti](https://www.npmjs.com/package/@webc.site/cli) tərcümə və komponent yayımı geri çağırışları üçün əvvəlcədən konfiqurasiya edilib.
