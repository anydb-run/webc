# Sayt quruluşu interfeysi

Sayt konfiqurasiyasını, Markdown sənədlərini, komponent nümunələrini və açıq resursları yerləşdirilə bilən statik sayta çevirir, eyni zamanda tələb üzrə yüklənən interaktiv adaları, dil paketlərini, sayt xəritəsini və ikonları çıxarır. `page`, `app` və `s3` olmaqla üç rejimi dəstəkləyir.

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
- `setUiDir(dir)` komponent kataloqunu müəyyənləşdirir; göstərilmədikdə konfiqurasiyadakı `ui_dir` və ya `ui` istifadə olunur.
- `setFromLang(lang)` mənbə dili müəyyənləşdirir; göstərilmədikdə konfiqurasiyadakı `from` və ya `zh` istifadə olunur.
- `setMode(mode)` `page`, `app` və ya `s3` rejimlərindən birini seçir, varsayılan `page`-dir.
- `setOut(dir)` çıxışın kök kataloqunu müəyyənləşdirir; göstərilmədikdə konfiqurasiyadakı `out` istifadə olunur. Faktiki çıxış `<out>/<mode>` altında yerləşir, `s3` rejimində isə əlavə olaraq onun altındakı `www` kataloquna yerləşir. Quruluş cari rejimin çıxış kataloqunu təmizləyir.
- `setCacheDir(dir)` önbellek kök kataloqunu müəyyənləşdirir, varsayılan dəyər `.cache/webc-site`-dir.
- `setExt(ext)` səhifə marşrutlarının uzantısını təyin edir, varsayılan olaraq boş sətirdir; `app` rejimində uzantı heç vaxt əlavə edilmir.
- `setImportmap(enable = true)` konfiqurasiyadakı idxal xəritələrindən istifadənin idarə edilməsini təmin edir, varsayılan olaraq aktivdir.
- `setExtensionless(enable)` statik resursların uzantılarının silinməsini idarə edir; göstərilmədikdə konfiqurasiyadakı dəyər istifadə olunur, `s3` rejimində isə varsayılan olaraq silinir.
- `setTran(enable)` quruluşdan əvvəl tərcümə geri çağırışının çağırılıb-callırılmayacağını idarə edir; göstərilmədikdə konfiqurasiyadakı `tran` istifadə olunur.
- `setWriteHistory(enable = true)` səhifə tarixinin yazılıb-yazılmayacağını idarə edir; deaktiv edildikdə yalnız mövcud tarix oxunur.

### Statik resurslar

- `setCdnOut(dir)` resursların çıxış kataloqunu təyin edir.
- `setCdnPrefix(prefix)` resurs ünvanlarının ön şəklini təyin edir və sonuna sətir işarəsi əlavə edir.
- `setSuffix(suffix)` vahid uzantı təyin edir; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` və `setBinSuffix` metodları müvafiq resurs növləri üçün bu dəyəri ayrıca əvəz edir.
- `setEmit(emit)` resursların yazılmasını fərdiləşdirir. `emit(buf, kind, ext, hash)` resurs məzmununu, növ nömrəsini, uzantısını və məzmunun həştini qəbul edərək resurs açarını qaytarır. Göstərilmədikdə resurs kataloquna yazılır; `s3` rejimində isə `upload(key, buf, mime)` də çağırılır.
- `setConcurrency(n = 16)` resursların paralel yazılma sayını təyin edir.

### Önizləmə və geri çağırışlar

- `setPreview(enable)` quruluşdan sonra lokal önizləmə xidmətini işə salır.
- `setHost(host)` və `setPort(port)` önizləmənin dinlədiyi ünvanı və portu təyin edir; göstərilmədikdə konfiqurasiyadakı `preview.host` və `preview.port` istifadə olunur.
- `setTranslate(translate)` tərcümə funksiyasını qeydiyyatdan keçirir. Tərcümə aktivləşdirildikdə quruluşdan əvvəl `translate(conf)` çağırılır.
- `setPublish(publish)` komponentlərin yayımlanması funksiyasını qeydiyyatdan keçirir. `page` rejimində `publish(conf, cacheDir, version)` çağırılır.

## Quruluş nəticələri

`await job.build()` cari quruluşun xülasəsini qaytarır:

- `mode`: cari quruluş rejimi.
- `out_dir` və `cdn_out_dir`: saytın kök kataloqu ilə statik resurslar kataloğunun mütləq yolları.
- `comp_li`: quruluşa cəlb olunan komponentlərin adları siyahısı.
- `lang_li`: qurulan dillərin siyahısı.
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
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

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
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` saytın kök ünvanıdır; `name` və `author` səhifə meta məlumatları üçün istifadə olunur.
- `from`, `out`, `ui_dir` və `ext` quruluş üçün varsayılan dəyərlər təmin edir və tapşırıq metodları tərəfindən əvəz edilə bilər.
- `pug`, `view`, `i18n`, `entry`, `history` və `public` sahələri sayt kataloquna və ya layihə kökünə nəzərən yerləşməni göstərir.
- `doc_comp` Markdown sənədlərində istifadə olunan komponentləri müəyyənləşdirir, varsayılan olaraq `Code`, `H1`, `Md` və `O`-dur.
- `css` ümumi üslub sənədlərinin siyahısıdır və `app` rejimində nəzərə alınmır.
- `math.font` formulalı səhifələrdə yüklənən şrift üslub cədvəlidir; `md` sənəd keçidlərini, məzmunu və şəkillərin əsas ünvanını eləcə də xarici keçidlərin yeni pəncərədə açılma davranışını idarə edir.
- `favicon` sayt ikonasının mənbə faylını, fon rəngini, boşluqları, adını və mövzu rəngini idarə edir; `app` rejimində ikona yaradılmır.
- `preview.host` və `preview.port` önizləmə xidmətinin standart dəyərləridir.
- `not_found.view` 404 səhifəsinin görünüşünü müəyyən edir; göstərilmədikdə `pug/404.pug` faylının mövcudluğu yoxlanılır.

### Hədəf konfiqurasiyası və yayımlama

`page`, `app` və `s3` bölmələri müvafiq rejimlərin konfiqurasiyasını əvəz edir; `publish` ünvanına göstərilən JS modulu standart olaraq `{ page, app, s3 }` obyektini ixrac edir və onu müvafiq hədəf konfiqurasiyası ilə birləşdirir.

- `prefix` statik resursların ünvan prefiksini təyin edir; `page` üçün standart dəyər `/a/`-dır, `s3` üçün isə saytla eyni mənşəli olmayan ünvan mütləq təyin edilməlidir.
- `cdn_out` statik resursların çıxış kataloqunu, `suffix` resurs sonluğunu, `ext` isə səhifə marşrutunun genişlənməsini təyin edir.
- `extensionless` resurs sonluğunun silinib-silinməyəcəyini idarə edir.
- `importmap` xarici asılılıqların xəritələnməsini təyin edir. Həm adlar, həm də ünvanlar ya `/` ilə bitməli, ya da heç biri `/` ilə bitməməlidir. `app` rejimində bütün asılılıqlar əvvəlcədən qablaşdırılmalı və idxal xəritəsi saxlanılmamalıdır.
- `s3.upload` statik resursları yükləmək üçün resurs açarını, məzmununu və MIME növünü qəbul edir; göstərilmədikdə resurslar yalnız yerli kataloqa yazılır.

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

Frontmatter hissəsində `publish: false` göstərilən Markdown səhifələri keçirilir. Səhifələr çıxış yollarına görə sabit şəkildə sıralanır və eyni çıxış üçün yalnız ilk uyğun mənbə saxlanılır.

## Açıq fayllar

Proyektin kök kataloqundakı `public/` saytın kök yoluna uyğundur. İnkişaf zamanı fayllar Rsbuild tərəfindən birbaşa təmin edilir; `page` və `s3` quruluşu zamanı isə saytın kök kataloquna kopyalanır. Oflayn `app` bu faylları ehtiva etmir.

- Sayt ikonası standart olaraq `site/logo.svg` faylından oxunur; `favicon.src` vasitəsilə sayt konfiqurasiyasına nəzərən nisbi yol göstərilə bilər. Quruluş zamanı mənbə faylı olduğu kimi `public/favicon.svg` adlandırılaraq kopyalanır, həmçinin `favicon.ico`, PNG və tətbiq manifesti yaradılır. Brauzer tab ikonasını `/favicon.ico` ünvanından oxuyur.
- İnkişaf serveri ikona mənbə fayllarını izləyir. Fayl saxlanıldıqda ikona avtomatik yenidən yaradılır və səhifənin yenilənməsi bildirilir. SVG müvəqqəti emal edilə bilmirsə əvvəlki ikona saxlanılır, düzəlişdən sonra yeniləmə davam etdirilir.
- Tətbiq manifesti 192 və 512 piksellik ölçülər üçün müvafiq olaraq şəffaf və kəsilə bilən ikonalar təmin edir. Kəsilə bilən ikonalar və Apple təmas ikonası fon rəngi kimi `favicon.bg` istifadə edir. `favicon.pad` 64 vahidlik kətanın hər tərəfindəki boşluğu ifadə edir, standart dəyər 12-dir. Kəsilə bilən ikonada ən azı 14 boşluq saxlanılmalıdır ki, kvadrat naxışın dörd küncü də [dəyirmi təhlükəsizlik zonası](https://www.w3.org/TR/appmanifest/#icon-masks) daxilində qalsın.
- İkona mənbə fayllarını, sayt konfiqurasiyasını və əl ilə idarə olunan açıq faylları commit edin. `public/` altında avtomatik yaradılan ikonalar və tətbiq manifesti commit edilməməlidir; fayl adları üçün proyektdəki `.gitignore` faylına baxın.
- İlk işəsalma zamanı çatışmayan `robots.txt` yaradılır, sonrakı dəfələrdə isə əl ilə edilmiş dəyişikliklər saxlanılır. Domen dəyişdikdə oradakı sayt xəritəsinin ünvanı da yenilənməlidir.
- Domen təsdiq fayllarını `public/` kataloquna yerləşdirmək olar. Sayt xəritəsi və RSS marşrutlara əsasən yaradıldığı üçün əl ilə idarəetməyə ehtiyac yoxdur.

## Köməkçi ixracatlar

Yol üzrə idxal zamanı aşağıdakı quruluş köməkçi interfeysləri də mövcud edilir:

- `@webc.site/site/conf.js` faylındakı `confLoad(options)` funksiyası `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` və `importmap` parametrlərini qəbul edir və normallaşdırılmış sayt konfiqurasiyasını qaytarır.
- `@webc.site/site/dev.js` faylı standart olaraq inkişaf serverini işəsalma funksiyasını ixrac edir; parametrlər arasında `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port` və `host` var.
- `@webc.site/site/route.js` faylındakı `routeScan(conf)` funksiyası `{ comp_li, lang_li, page_li }` qaytarır.
- `@webc.site/site/public.js` faylındakı `publicCopy({ public_dir, out_dir, worker_file })` açıq faylları kopyalayır və Service Worker qurur; `faviconWatch(conf, cache_dir, reload)` isə ikona mənbə fayllarını izləyir.
- `@webc.site/site/history.js` faylındakı `historyRead(csv_path)` səhifə tarixini oxuyur, `historySync(csv_path, item_li, cwd, now_iso?)` isə tarixi birləşdirib yazır.
- [Komanda sətiri aləti](https://www.npmjs.com/package/@webc.site/cli) tərcümə və komponent yayımı geri çağırışları üçün əvvəlcədən konfiqurasiya edilib.
