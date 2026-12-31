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
- `setOut(dir)` `page` və `app` üçün çıxışın kök kataloqunu təyin edir. Qurulma zamanı məlumatlar eyni səviyyədəki müvəqqəti kataloqa yazılır və yalnız səhifələr, resurslar və komponent paketləri tamamlanandan sonra `<out>/<mode>` əvəz edilir. Müstəqil resurs kataloqu da eyni vaxtda dəyişdirilir; dəyişdirmə uğursuz olarsa, əvvəlki vəziyyətə qayıdılır. S3 rejimi çıxış kataloqunu yaratmır və təmizləmir.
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
- `setPublish(publish)` komponentlərin yayımlanması funksiyasını qeydiyyata alır. Yalnız `page`-də komponent görünüşü aktivləşdirilib və rəsmi komponentlər mövcud olduqda `publish(conf, comp_li, version, dict_map)` çağırılır. Bu tapşırığın `conf.out_dir` sahəsinə yazın. `dict_map` komponent kataloqlarına əsasən artıq emal olunmuş lüğətləri təqdim edir.

## Xarici yayımlama

`@webc.site/site` modulundan `release`-i idxal edin. `const [url, compile] = release(cwd)` ilə sayt ünvanını oxuyun, resurs domenini uyğunlaşdırdıqdan sonra `await compile(cdn_prefix, progress)` çağırışı edin. İxtiyari `progress` mərhələ adını və sayını qəbul edir.

Hər iki addım eyni oxunuş zamanı əldə edilmiş `site.nt`-dən istifadə edir. Qurucu `[assets, pages, lang_li]` qaytarır; onları yükləmək çağırış edən tərəfə aiddir, saytın yayım geri çağırışı isə atlanır.

## Quruluş nəticələri

Marşrutlaşdırma, nümayiş və lüğətlər eyni yayım kontekstindən istifadə edir. Nümayiş saytı rəsmi komponentlərdən və sayt giriş nöqtəsindən skan edilir, biznes saytı isə yalnız sayt istinadları üzrə komponentləri toplayır. Qaralama birbaşa və ya dolayı şəkildə istinad edildikdə asılılıq zənciri bildirilir. Server tərəfli renderləmə və komponentlərin paylanması eyni lüğətlər dəstindən istifadə edir. İstehsal quruluşu giriş mənbə kodunu birbaşa paketləyiciyə təqdim edir, skript və üslubları isə girişdən yaranan asılılıq qrafından oxuyur. Yalnız inkişaf xidməti və `webc gen` `site/.gen` qovluğuna yazır.

`page` və `s3` ikonaların, statik faylların və xidmət treddərinin skriptlərinin yaradılması prosesindən eyni şəkildə istifadə edir. Statik fayllar konfiqurasiyadakı üslublarla birlikdə yoxlanılır; qaralama resurslarına istinad edən yumşaq keçidlər quruluşu dayandırır. Disk quruluşu adi statik faylları birbaşa kopyalayır, yaradılan ikonalar isə yalnız çıxış qovluğuna yazılır. `page` komponent paketi endirmə siyahısını və faylları birbaşa yaddaşdan istifadə edir. Adi biznes saytı komponent qovluğu və ya nümayiş giriş nöqtəsi yaratmır. `app` səhifə məlumatlarını dil üzrə ardıcıl şəkildə seriyalaşdırır və paketləmə başa çatdıqdan sonra bu məlumatları oflayn skriptə parametr kimi yazır; beləliklə, paketləyici bütün saytın səhifə məlumatlarını emal etməli olmur.

`await job.build()` cari quruluşun xülasəsini qaytarır:

- `mode`: cari quruluş rejimi.
- `page` və `app` `out_dir` və `cdn_out_dir` qaytarır.
- S3 rejimi `s3: [assets, pages]` qaytarır. Bunlar müvafiq olaraq müstəqil resurs domeninə və əsas sayta uyğun gəlir və `[Buffer, MIME növü, tam yoxlama cəmi?]` formatında obyekt açarları üzrə saxlanılır. Daxili resurs yazıcısı yayımlayıcı tərəfindən yenidən istifadə oluna biləcək tam yoxlama cəmini təmin edir; səhifələrin və fərdi yazma nəticələrinin yoxlama cəmlərini isə yayımlayıcı hesablayır. Ana səhifənin açarı `index.html`-dir, dil ana səhifələri və sənədlərin açarları `zh`, `zh/doc/dev` kimi görünür və növü `text/html; charset=utf-8` olur.
- `comp_li`: quruluşa cəlb olunan komponentlərin adları siyahısı.
- `lang_li`: dil menyu sırasına görə düzülən bu saytın dil siyahısı.
- `route_li`: səhifə çıxış yolları siyahısı; dil ön şəkilləri daxil edilmir.
- `lang_hash_li`: hər dil üçün `[i18n_hash, data_hash]` resurs həşt siyahısı.
- `cdn_prefix` skriptlər, məlumatlar, lüğətlər və şriftlər üçün ortaq resurs ünvanının prefiksidir.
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

Saytdaxili keçidlər marşrut əsasında tələb olunan yan paneli müəyyənləşdirir; əsas mətn və yan panel paralel oxunur. Eyni ünvanın yan paneli və axtarışı in-progress sorğudan ortaq şəkildə istifadə edir; sorğu yalnız son oxuyucu ayrıldıqdan sonra ləğv olunur. Oflayn tətbiqlər daxilə gömülmüş məlumatları birbaşa oxuyur.

`nav` və `route` hər ikisi çıxış yolunu `out` açar kimi istifadə edir; `nav` daxilindəki maddələr yazılış sırasına görə yuxarı paneldə göstərilir, aktivləndirmə `out`-ın statik prefiksini əsas götürür (məsələn, `doc/{path}` `doc` və `doc/*` ilə uyğunlaşır). Yer tutucuları olan `nav` maddələri üçün `href` açıq şəkildə təyin edilməlidir (məsələn, `href: doc`).

Hər maddə üçün dəstəklənən sahələr:

- `i18n`: yalnız `nav`-da istifadə olunur, tərcümə açarına uyğun gəlir, standart olaraq `out` götürülür.
- `href`: yalnız `nav`-da istifadə olunur, naviqasiya keçidinin hədəf çıxış yoludur, standart olaraq `out` götürülür.
- `src`: mənbə fayl şablonudur, `{lang}`, `{name}` və `{path}` dəstəklənir. Göstərilmədikdə yalnız çıxışı olan virtual səhifə hesab edilir.
- `view`: renderləmə görünüşünün adı; standart olaraq `doc`-dur.
- `ignore`: nəzərə alınmayacaq fayl adları və ya nisbi yollar siyahısı.
- `rss`: `true` olaraq təyin edildikdə standart RSS əlavə edilir; kanal adı da göstərilə bilər.
- `back`: qayıdış hədəfidir; `out`, tərcümə açarı `i18n` və `mode` (`all` və ya `mob`) daxildir.
- `href_base`, `dir_base` və `img_base` sənəd keçidlərinin, məzmunun və şəkillərin əsas ünvanlarını əvəz edir.
- `ext_blank`: xarici keçidlərin yeni pəncərədə açılıb-açılmayacağını əvəz edir.

Sənəd marşrutları vahid şəkildə `doc/{path}` və `href: doc` istifadə edir:

- `README.md` kataloq marşrutuna birləşdirilir (kök kataloqdakı `README.md` `doc` kimi çıxarılır, `<dir>/README.md` isə `doc/<dir>` kimi çıxarılır).
- Saytda `{lang}` ehtiva edən `doc/*` marşrutu təyin edildikdə, `<doc_root>/index.nt` faylında boş olmayan yan panel sırası elan edilməlidir (səviyyəsi eyni siyahı və ya iç-içə xəritə dəstəklənir, maddələrdə `.md` şəkilləri atıla bilər). Siyahı yoxdursa və ya boşdursa, quraşdırma dərhal dayandırılır.
- `index.nt`-də `README` göstərilmədikdə belə, sənədin ana səhifəsi `doc` həmişə ən əvvəldə qalır; siyahıya daxil edilməmiş səhifələr yollarına görə əlifba sırası ilə sonda əlavə olunur.
- Alt kataloqdakı `name.md` faylından frontmatter çıxarıldıqda yalnız bir səviyyəli başlıq (`# Başlıq`) qalırsa, bu həmin kataloqun qrup etiketi kimi qəbul edilir və ayrıca səhifə yaradılmır; tərcümə mövcud deyilsə mənbə dilindəki başlığa qayıdılır. Mətn ehtiva edən `name.md` isə adi səhifə kimi emal olunur.

Səhifələr çıxış yolu üzrə sabit sıralanır; eyni çıxış üçün yalnız ilk uyğun mənbə saxlanılır.

- Yayımlama zamanı mənbə sənədin baş hissəsindəki `publish: false` müvafiq marşrutu, komponenti, lüğəti və çoxdilli indeksi istisna edir. Açıq komponent və ya onun nümayiş versiyası tək qəbzlə birbaşa və ya dolayı şəkildə istinad edildikdə, qurucu asılılıq zəncirini sadalayır və prosesi dayandırır.
- Yayımlanmış səhifənin tərcüməsi çatışmırsa, boşdursa və ya ayrıca tək qəbz kimi işarələnibsə, qurucu bütün xəta məlumatlarını yekunlaşdırır və əvvəlki yayımlama kataloqunu saxlayır. Lüğətdə sözlərin çatışmaması da yayımlamanı maneə törədir.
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

İlk ekranda və sonrakı naviqasiyada modulların yüklənməsi işləri görüş nömrəsinə görə paylaşılır. Məqalələr arasında keçid zamanı artıq yüklənmiş görüş kodları təkrar istifadə olunur, səhifə məzmunu və qoşma vəziyyəti isə yenə də cari səhifə tərəfindən idarə olunur. Yükləmə uğursuz olduqda növbəti naviqasiyada modullar yenidən sorğalanır.

Veb-səhifələr `rel="describedby"` vasitəsilə dil indeksinə, `rel="alternate" type="text/markdown"` vasitəsilə isə əsas mətnə istiqamətlənir. Səhifə və ya dil dəyişdirildikdə standartlaşdırılmış ünvan, dillərarası keçidlər, paylaşım xülasəsi və struktur verilənlər sinxron yenilənir. 404 səhifəsi `noindex` kimi işarələnir.

Format üçün [llms.txt təklifinə](https://llmstxt.org/), [Sayt xəritəsi protokoluna](https://www.sitemaps.org/protocol.html) və [Google-un çoxdilli veb-səhifələr bələdçisinə](https://developers.google.com/search/docs/specialty/international/localized-versions) baxın.

## Açıq fayllar

Layihə kök qovluğundakı `public/` saytın kök yoluna uyğun gəlir. İnkişaf zamanı faylları Rsbuild təmin edir, `page` onları çıxış qovluğuna köçürür, S3 rejimi isə onları əsas sayt obyektlər kolleksiyasına oxuyur. Oflayn tətbiqlər bu faylları ehtiva etmir.

- Saytın simvolu sayt qovluğundakı `logo.svg`-ni oxuyur. Yerli qurulum mənbə faylını `public/favicon.svg` kimi kopyalayır. S3 rejimi yaddaşda eyniadlı obyektlər yaradır. Hər iki rejim `favicon.ico`, PNG və tətbiq manifesti yaradır. Brauzer vərəq simvolunu `/favicon.ico`-dan oxuyur.
- İnkişaf serveri marşrutları skan edərkən yalnız mənbə mətnini oxuyur; səhifəyə, kataloğa və ya indekse müraciət zamanı müvafiq dildə tərcümə oxunur. Tərcümələr və çatışmayan tərcümə nəticələri növbəti skanlanmaya qədər keşdə saxlanılır. İstifadəyə verilməzdən əvvəl bütün səhifələrin tərcümələri yenə yoxlanılır.
- Tərəqqi serveri sayt, komponent və genişləndirmə qovuqlarında qısa müddət ərzində edilən yadda saxlamaları bir skanlama birləşdirir. Skanlama ardıcıllıqla icra olunur, uğurlu olduqda marşrut dəyişdirilir. Konfiqurasiyada xəta olduqda mövcud səhifə saxlanılır, düzəliş edildikdən sonra yenidən yadda saxlamaqla təkrar cəhd etmək olar.
- İnkişaf serveri ikona mənbə fayllarını izləyir. Fayl saxlanıldıqda ikona avtomatik yenidən yaradılır və səhifənin yenilənməsi bildirilir. SVG müvəqqəti emal edilə bilmirsə əvvəlki ikona saxlanılır, düzəlişdən sonra yeniləmə davam etdirilir.
- Tətbiq manifesti 192 və 512 piksellik ölçülər üçün müvafiq olaraq şəffaf və kəsilə bilən ikonalar təmin edir. Kəsilə bilən ikonalar və Apple təmas ikonası fon rəngi kimi `favicon.bg` istifadə edir. `favicon.pad` 64 vahidlik kətanın hər tərəfindəki boşluğu ifadə edir, standart dəyər 12-dir. Kəsilə bilən ikonada ən azı 14 boşluq saxlanılmalıdır ki, kvadrat naxışın dörd küncü də [dəyirmi təhlükəsizlik zonası](https://www.w3.org/TR/appmanifest/#icon-masks) daxilində qalsın.
- İkona mənbə fayllarını, sayt konfiqurasiyasını və əl ilə idarə olunan açıq faylları commit edin. `public/` altında avtomatik yaradılan ikonalar və tətbiq manifesti commit edilməməlidir; fayl adları üçün proyektdəki `.gitignore` faylına baxın.
- İlk işəsalma zamanı çatışmayan `robots.txt` yaradılır, sonrakı dəfələrdə isə əl ilə edilmiş dəyişikliklər saxlanılır. Domen dəyişdikdə oradakı sayt xəritəsinin ünvanı da yenilənməlidir.
- Domen təsdiq fayllarını `public/` kataloquna yerləşdirmək olar. Sayt xəritəsi və RSS marşrutlara əsasən yaradıldığı üçün əl ilə idarəetməyə ehtiyac yoxdur.

## Köməkçi ixracatlar

Yol üzrə idxal zamanı aşağıdakı quruluş köməkçi interfeysləri də mövcud edilir:

- `@webc.site/site/conf.js` faylındakı `confLoad(options)`: parametrlərə `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` və `importmap` daxildir; standartlaşdırılmış sayt konfiqurasiyasını qaytarır.
- `@webc.site/site/dev.js` standart olaraq inkişaf serverini işə salan funksiyayı ixrac edir; parametrlərə `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` və `host` daxildir.
- `@webc.site/site/route.js`-dəki `routeScan(conf)`: `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }` qaytarır. Mənbə faylı olan səhifələrin əsas mətni `page.source.text(lang)` ilə oxunur. Əvvəllər `text.get(lang)` çağırılan yerlərdə bu funksiya çağırılmalıdır; tərcümənin mövcudluğunu yoxlayarkən `undefined` ilə müqayisə aparılır.
- [Komanda sətiri aləti](https://www.npmjs.com/package/@webc.site/cli) tərcümə və komponent yayımı geri çağırışları üçün əvvəlcədən konfiqurasiya edilib.
