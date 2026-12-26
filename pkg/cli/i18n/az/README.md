# @webc.site/cli

`webc` komanda sətiri aləti; komponent skeletinin qurulması, isti yeniləndirmə debugginəsi, ikiaddımlı müstəqil Web komponentinin qurulması, Git və nisbi yol simvlik linkləri əsasında komponent sinxronizasiyası, çoxdilli tərcümə kompilyasiyası və statik təqdimat saytının qurulmasından məsuliyyət daşıyır

Hər bir alt əmr eyni zamanda modul kimi yol üzrə ixrac olunur və Node və ya Bun skriptlərində proqramlı şəkildə çağırıla bilər.

## Quraşdırma

Qlobal komanda sətiri alətini quraşdırın (əvvəlcə [Bun](https://bun.sh/) quraşdırılmalıdır):

```sh
bun i -g @webc.site/cli
```

## İstifadə

Bir komponent yaradın və onu əvvəlcədən nəzərdən keçirin və ya bütün nümayiş saytını göstərin:

```sh
# ui/Alert alt qovluğunda komponent, üslub, terminlər və nümayiş şablonu yaradın
webc new Alert

# Bütün kitabxananın nümayiş saytının inkişaf serverini işə salın
webc dev

# Tək komponent üçün sınaq serverini işə salın
webc dev Copy
```

İkiaddımlı şəkildə müstəqil komponent qurun və ya atası dizindəki `webc` repozitoriyasından simvlik link komponentləri sinxronlaşdırın

```sh
# Birinci mərhələ: ui/ qovluğunu oxunaqlı, nisbi yollu və npm asılılığı olmayan endirilə bilən komponentə (dist/dl) kompilyasiya edin
webc dl

# İkinci mərhələ: dist/dl qovluğundan CDN/npm üçün yayımlanacaq sıxılmış və onlayn URL importu mümkün olan məhsullar (dist/pub) yaradın
webc pub

# Atası dizində `../webc`-i klonlayın və ya yeniləyin, layihə istinadlarını skan edin və komponentləri ilə onların ötürülən asılılıqlarını `ext/webc`-ə simvlik link edin
webc add

# Göstərilən komponentləri açıq şəkildə simvlik link edin və ya `git pull`-u atlayıb yerli repozitoriyadan istifadə edin
webc add Copy --no-pull
```

Nümayiş saytını və ya dil paketini tərcümə edib qurun：

```sh
# .nt sintaksisini yoxlayın və @i18n.site/sdk vasitəsilə artımlı tərcüməni icra edin
webc tran

# Yalnız dil paketlərini dist/i18n qovluğuna kompilyasiya edin
webc i18n

# Müstəqil nümayiş saytı qurun（eyni anda /c/ onlayn komponent paketini və komponentlər üzrə gec yüklənən nümayiş dil paketlərini ixrac edin），lokal önizləməni işə salmaq mümkündür
webc site --preview
```

## Komanda sətiri parametrləri

### `new <name>`

İlk hərf skelet növünü müəyyən edir. Mövcud qovluqlar üstünə yazılmayacaq.

- `webc new motionCurve` kiçik camelCase adlandırmasını istifadə edir, təmiz skript girişi `_.js` və yayından saxlanan `i18n/<from>/README.md` yaradır.
- `webc new Alert` böyük PascalCase adlandırmasını istifadə edir, komponent girişi, stillər, açıqlama sənədi, komponent termini və müstəqil demo yaradır.

- `<name>`: Zorunlu mövqe parametri, komponentin adı
- `--ui-dir`: Komponent kitabxanasının kök qovluğu, standart `ui`
- `--from`: Mənbə dilinin kodu, standart `zh`
- `--cat`: `site/compGroup.js`-ə yazılan kateqoriya adı (kiçik kamel yazılışı standart olaraq `cat_js`-ə aid edilir)

### `check`

Vahid şəkildə üslub vahidlərinin yoxlanılması, anbarın statik qaydalarının qorunması, `ext/webc` simvolik keçidin yoxlanması (mövcuddursa, üst qovluq `../webc/ui` üzrə yoxlanılır) və `knip` icra olunur. İstisna halında sıfırdan fərqli statusla çıxılır.

### `dev [comp]`

Tək komponent üçün izolyasiya olunmuş sınaq və ya nümayiş saytının inkişaf serverini işə salın。

- `[comp]`: İxtiyari komponent adı; göstərilmədikdə bütün saytın nümayiş xidməti işə salınır
- `--ui-dir`: Komponent kitabxanasının kök qovluğu, standart `ui`
- `--site-dir`: Nümayiş saytının mənbə kodu qovluğu, standart `site`
- `--conf, -c`：sayt konfiqurasiya faylının yolu，standart olaraq `<site-dir>/site.nt` oxunur
- `--from`: Mənbə dilinin kodu, standart `zh`
- `--port`: Web sınaq portu, standart dəyər `3000`
- `--host`: Dinləmə hostu, standart `127.0.0.1`

### `dl`

Birinci mərhələli quraşdırma: Komponent qovluğunu oxunaqlı, npm asılılığı olmayan müstəqil ESM qovluğuna kompilyasiya edin (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, ortaq çalışma zamanı `_/` və `manifest.json`).

- `--ui-dir`: Komponent kitabxanasının kök qovluğu, standart `ui`
- `--from`: Mənbə dilinin kodu, standart `zh`
- `--out`: Çıxış qovluğu, standart `dist/dl`
- `--tran`: Quraşdırmadan əvvəl `tran` artımlı tərcüməsini icra edin, standart `false`

### `pub`

İkinci mərhələli quraşdırma: Yalnız `dl` çıxış qovluğunu oxuyun və kök qovluğunda sıxılmış `<Comp>.js` (daxili CSS, `svg/<hash>.js`-in təkrarlanmadan bölünməsi, tək komponent qovluğu `i18n/<Comp>/<lang>.js`) və `dl/` alt qovluğundan ibarət iki səviyyəli yayım paketi yaradın.

- `--dl`: Birinci mərhələli quraşdırmanın nəticə qovluğu, standart `dist/dl`
- `--out`: Yayım pakətinin çıxış qovluğu, standart `dist/pub`
- `--name`: Yaradılan `package.json` paketinin adı, standart `@webc.site/ui`
- `--ver`: Paketin versiya nömrəsini müəyyən edin; göstərilmədikdə cari iş qovluğunun `package.json` faylı oxunur və ya `0.1.0`-a qayıdılır

### `add [comp..]`

Host layihənin atası dizində `webc` repozitoriyası avtomatik olaraq klonlanır və ya fast-forward çəkilişlə yenilənir (standart: `../webc`). Layihə mənbə kodu və `site.nt`-də aktivləşdirilmiş daxili görünüşlər skan edildikdən sonra tələb olunan komponentlər və onların ötürülən asılılıqları nisbi yolla `ext/webc`-ə simvlik link edilir. İş sahəsində commit edilməmiş dəyişikliklər varsa və ya oflayn rejimdədirsə, yerli nüsxə saxlanılır və simvlik link sinxronizasiyası davam etdirilir

- `[comp..]`: İxtiyari mövqeyi parametr; tərk ediləndə layihə istinadları avtomatik skan edilir, göstərildikdə verilən komponent və onun ötürülən asılılıqlarına simvlik link qurulur
- `--ext, --out`: Hədəf xarici komponent dizini, standart: `ext/webc`
- `--from`: Yerli `ui` dizinini birbaşa göstərin, `git clone` və `git pull`-u atlayın
- `--repo`: `webc` klonlanarkən istifadə olunan Git repozitoriya ünvanı, standart: `https://atomgit.com/anydb/webc.git`
- `--site-dir`: Aktiv daxili görünüşləri skan etmək üçün sayt konfiqurasiyası və giriş dizini, standart: `site`
- `--pull` / `--no-pull`: Atası dizində `webc` repozitoriyası mövcud olduqda `git pull`-ın icra edilə biləcəyini müəyyənləndirir, standart: `true`
- `--list`: Simvlik link edilmiş komponentləri və vəziyyətləri siyahılayır
- `--check`: Asılı, səhv və ya ziddiyyətli simvlik linklərin mövcudluğunu yoxlayır, anomaal halda qeyri-sifr çıxış kodu ilə dayanır
- `--prune`: Artıq layihə mənbə kodu və ya ötürülən asılılıqlar tərəfindən istinad olunmayan simvlik linkləri təmizləyir

Çoxdilli komponentlər nisbi import vasitəsilə `$i18n/_.js`-ə asılıdır. `webc dl` komponentin giriş nöqtəsini, girişin istinad etdiyi köməkçi JS modullarını və `default.js`-dəki `$i18n` makrolarını kompilyasiya edir. `webc add` bu modulu və onun ötürülən asılılıqlarını avtomatik simvlik link edir; ayrıca link etmək üçün `webc add '$i18n'` istifadə edin, CDN-ə nəşr edildikdə uyğunsu ` $i18n.js`-dir

### `site [mode]`

Quraşdırma rejimini seçmək üçün `webc site app`, `webc site page` və ya `webc site s3` əmrlərindən istifadə edin. Rejim göstərilmədikdə `page` qurulur. Repozitoriyada `webc site` əvəzinə `bun site` istifadə etmək olar.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- `app` mobil WebView üçün uyğundur. Giriş nöqtəsi `#/zh/doc/dev` formatında marşrutdan istifadə edir. Səhifə məlumatları, nümunələr, terminlər və kod asılılıqları vahid bir JS faylına daxildir. Üslublar paketin daxilində yerləşdirilir və sistem şriftlərindən istifadə olunur. Biznes interfeysləri yenə də tətbiq tərəfindən təmin edilir.
- `page` bütün `page/` qovluğunu saytın kök kataloquna yerləşdirir. Server `/zh/doc/dev` yolunu `/zh/doc/dev.html` faylına uyğunlaşdırmalıdır. Sayt daxilində keçidlər JSON məlumatlarını tələb üzrə yükləyir. 404 səhifəsi, RSS, sayt xəritəsi, ikonlar və `/c/` komponent paketi saxlanılır.
- ` s3` yalnız yadda qurulur. Resurs domen adı hash resursları və `<hash>.md` məzmununu təqdim edir, əsas sayt isə veb səhifələrini, indeksini və sayt xəritəsini təqdim edir. Resurs domen adı əsas saytın domenlər arası oxumasına icazə verməlidir. Ana səhifə `index.html` istifadə edir, digər səhifələr isə birbaşa `zh`, `zh/doc/dev` kimi obyektlər açarlarından istifadə edir. Köhnə `/zh/` bağlantıları 301 yönləndirməsilə `/zh`-ə yönləndirilir və sorğu parametrləri qorunur.

Hər iki onlayn mod saytın kök qovluğunda [llms.txt](https://llmstxt.org/) və `sitemap.xml` fayllarını yayımlayır. Model `/llms.txt` faylından dil seçir, sonra `/zh/llms.txt`-dən müvafiq Markdown mətnini axtarır. Axtarış sistemləri üçün yalnız `/sitemap.xml` təqdim edilməsi kifayətdir; bu fayl dillərə görə gzip hissəciklərini sadalayır. `page` üçün mətn ünvanı `/zh/doc/dev.md` formasındadır, `s3` üçün isə mətn ünvanı `s3.prefix` və fayl adından ibarətdir. Mətnlərin ictimai oxuna biləcəyini təmin edin.

Dərc parametrlərini `site/site.nt` faylına yazın; burada `url` standart ünvanları və indeksdəki mütləq keçidləri yaratmaq üçün istifadə olunur.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out`, `page` və `app` üçün çıxış kök qovluğunu müəyyən edir. `from`, səhifələri skanlaşdırma və tərcümə zamanı istifadə olunan mənbə dilini müəyyən edir.
- `lang.default` ziyarətçi dili uyğunlaşmadıqda istifadə olunan dildir, standart olaraq `en`-dir, sayt tərəfindən dəstəklənən dillərdən biri olmalıdır; `lang.order` dil menyu prioritet sırasını müəyyən edir.
- Dərc edilmiş səhifənin tərcüməsi yoxdursa, boşdursa və ya layihə kimi işarələnibsə, quruluş bütün çatışmazlıqları bir dəfə sadalayıb əvvəlki dərc kataloqu saxlayır.
- `page.prefix` resurs yolunu müəyyən edir; standart dəyər `/a/`-dır. Bu dəyər `/static/` kimi dəyişdirildikdə resurslar `page/static/` qovluğuna da yazılır.
- `s3.prefix` sahəsinə ayrıca resurs domenini və yolunu daxil edin. Yayımlamadan əvvəl nümunə domenləri öz domenlərinizlə əvəz edin. `s3.extensionless` parametri `false` olaraq təyin edildikdə müxtəlif fayl növlərinin orijinal uzantıları qorunub saxlanılır.
- `page`-də `cdn_out` təyin edərək ayrıca resurs çıxış qovluğunu göstərmək olar. Çıxış qovluğu iş qovluğuna nəzərən həll olunur, qurma zamanı təmizlənir, lütfən, ixtisaslaşdırılmış qovluqdan istifadə edin.
- Üst səviyyədə `tran: true` təyin etmək yerli qurma əvvəl artıq tərcüməni icra etməyə imkan verir. S3 rejimi yalnız mövcud tərcümələri oxuyur.

`publish.js` və `site.nt` eyni qovluqda yerləşir və build zamanı yüklənir. Aşağıdakı nümunə Page-ə asılılıqları paketləməyə, S3-ə isə jsDelivr-dən göstərilmiş versiyada `lang`-ı yükləməyə icazə verir. Əgər Page də eyni xəritədən istifadə edirsə, eksport olunan obyekdə `page: { importmap }` əlavə edin.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- `importmap` açarları modullara dəqiq uyğunlaşa və ya sonu `/` ilə bitən paket prefiksləri vasitəsilə alt yollarla uyğunlaşa bilər. Prefiks xəritələməsinin dəyərləri də `/` ilə bitməlidir. Xəritələmə göstərilmədikdə yerli asılılıqlar paketlənir. App bütün hallarda asılılıqları paketləyir.
- `publish.js` faylında `s3.publish(assets, pages)` təyin olunur. Qurucu yəxirdən tam siyahını toplayır və nəşr callback-inin bitməsini gözləyir. Hər iki obyekt qrupu yolu açar kimi və `[Buffer, MIME tipi]` qiymət kimi istifadə edir. Callback təyin edilməyibsə, yalnız qurma aparılır.
- S3 dillərə görə HTML-yı yaradıb sıxışdırır. Səhifələr sabit `/B.js` vasitəsilə üslubları, import xəritəsini və biznes skriptlərini yükləyir. Çoxdilli linklər sayt xəritəsinə daxil edilir.
- Yayım zamanı obyekt növünə uyğun olaraq `Content-Type` təyin edin. Əvvəlcə həş resursunu yükləyin. İlk qoşulma zamanı əvvəlcə `B.js`-i, sonra adi səhifəni və ana səhifəni yazın. Sonrakı yayımlarda ana səhifədən sonra `B.js`-ə keçin. `/B.js` üçün `Cache-Control: no-store` təyin edin və CDN ilə server işçi treddlərinin önbellekləməni keçməsini təmin edin.
- `webc site s3 --preview` səhifələri və statik resursları birbaşa yəxirdən təqdim edir və nəşr callback-ini atlayır. Kök yoldan başqa, sonunda slash olan ünvanlar 301 yönləndirməsi ilə slash-ı olmayan ünvanlara keçir, sorğu parametrləri isə qorunur.
- Resurs adı son məzmunun həşindən yaradılır. Quraşdırıcı əvvəlcə istinad olunan faylları emal edir, sonra istinadları yenidən yazır və yuxarı səviyyə faylların həşlərini hesablayır. Parçalar arasında dövr yarandıqda quraşdırma uğursuz olur və istinad zənciri sadalanır.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` və ya `-c` saytın konfiqurasiya faylını müəyyən edir; standart olaraq `site/site.nt` oxunur.
- `--preview` quraşdırmadan sonra önizləmə xidmətini işə salır; dinləmə ünvanı `preview.host` və `preview.port` parametrləri ilə müəyyən edilir.

### `i18n`

Qovluqdakı bütün komponent terminlərini skan edin və inkişaf rejimində komponent modulları üzrə və ya istehsal rejimində məzmun hasları üzrə yığılmış dil paketlərini kompilyasiya edib yaradın.

- `--dir`: Skan ediləcək qovluqların siyahısı, standart `['ui']`
- `--from`: Geri qayıdış mənbə dilinin kodu, standart `zh`
- `--mode`: Kompilyasiya rejimi; `prod` və `dev` dəstəklənir, standart `prod`
- `--suffix`: İstehsal paketi faylının sonluğu; boş sətr olaraq təyin edildikdə sadə has adı çıxışda yaradılır, standart `.js`
- `--out`: Yerli çıxış qovluğu, standart `dist/i18n`
- `--s3`: İstehsal dil paketlərini obyekt yaddaşına yükləyin və qaytarılan keçidləri `lang_map` faylına yazın, standart `false`
- `--tran`: Kompilyasiyadan əvvəl `tran` ilə terminləri tərcümə edin, standart `false`
- `--include-demo`: `demo` qovluğundakı terminlərin daxil edilib-edilməyəcəyi, standart `false`

### `tran`

Əvvəlcə [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) vasitəsilə bir səviyyəli `.nt` sintaksisini və interpolyasiya dəyişənlərini yoxlayın, sonra [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) vasitəsilə terminləri və sənədləri tərcümə edin.

- `--dir`: Tərcümə ediləcək qovluqların siyahısı; boş olduqda və `i18n.nt` mövcud olduqda konfiqurasiya faylının qaydalarına uyğun icra olunur
- `-c, --conf`: Tapşırıq konfiqurasiya faylının yolunu müəyyən edin
- `--from`: Mənbə dilinin kodu, standart `zh`
- `-t, --to`: Hədəf dil kodlarının siyahısını müəyyən edin; vergüllə ayrılma və ya parametrin təkrarlanması dəstəklənir
- `--api-conf`: Model interfeysinin konfiqurasiya faylının yolu (standart olaraq `I18N_API_CONF` və ya sistem konfiqurasiya qovluğu `i18n.site/api.nt` oxunur)
- `-j, --jobs`: Ümumi tərcümənin paralellik həddi
- `--theirs`: Git ziddiyyət işarələri mövcud olduqda birləşdirmə tərəfini üstün tutun, standart `false`
- `--purge`: Hədəf qovluqdakı tərcümə keşini təmizləyin və çıxın, tərcümə interfeysinə sorğu göndərilmir, standart `false`
- `--check`: Tərcümədən əvvəl `.nt` struktur yoxlamasını icra edin; keçmək üçün `--no-check` istifadə edilə bilər, standart `true`
- `--plain`: Tərcümə irəliləyişini məcburi olaraq sətir-sətir çıxış edin; standart olaraq terminalda irəliləyiş zolağı avtomatik yenilənir, standart `false`
- `--quiet`: Real vaxt tərcümə irəliləyişinin çıxışını bağlayın, standart `false`
- `--retry`: bəzi fayllar uğursuz olduqda avtomatik təkrar tərcümə cəhdlərinin sayı, standart `3`

## Proqramlaşdırma interfeysi

Hər bir alt əmr modulu `@webc.site/cli/cmd/` kataloqunda yerləşir. Standart ixrac olunan funksiya seçimlər obyektini və ya mövqeyinə görə ötürülən parametrləri qəbul edir; parametr adları müvafiq komanda xətti seçimlərinin snake_case formasındadır.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` komponent kataloqu yaradır və onun mütləq yolunu qaytarır.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`. Standart olaraq `comp` boş, `port` `3000`, `host` isə `127.0.0.1`-dir. `{ web, url }` qaytarır; bütün sayt rejimində normalaşdırılmış `conf` da daxil edilir.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })` əmrində standart çıxış `dist/dl` kataloğudur. `{ out_dir, comp_li, manifest }` obyektini qaytarır.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })` əmrində standart olaraq `dist/dl` kataloqundan məlumat oxuyur və `dist/pub` kataloğuna çıxış yaradır. Paket adı `@webc.site/ui` olur. `{ out_dir, name, version, comp_li }` obyektini qaytarır.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })`, atası dizindəki `webc` repozitoriyasını klonlayır və ya çəkir, komponentləri və ötürülən asılılıqları nisbi yolla simvlik link edir, `{ created, skipped, repo, action }` qaytarır; həmçinin `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` və vəziyyət sabitləri `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`-i xaric edir
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })` əmrində standart olaraq `['ui']` kataloqu skan edilir, rejim `prod`, çıxış isə `dist/i18n` kataloğudur. `{ manifest, lang_map, asset_li, diag_li }` obyektini qaytarır.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })` əmrində `clear` `true` olduqda `{ cleared }` obyektini qaytarır, əks halda SDK-nın tərcümə nəticələrini qaytarır. `on_progress(ev)` proqres hadisələrini qəbul edir; hadisə sahələrinə `kind`, `done`, `total`, `hit`, `fail`, `out` və `msg` daxildir. Modul həmçinin `progressRender(plain, out)` funksiyasını ixrac edir və proqres təsviri üçün geri çağırma funksiyasını qaytarır.
- `cmd/site.js`: `site(cwd)` tərcümə geri çağırması və komponent yayımı geri çağırması konfiqurasiya edilmiş sayt qurma tapşırığını qaytarır. Bundan sonra zəncirvari qurğular təyin edilə və `build()` metodu çağırıla bilər.

Parametr standart qiymətləri `@webc.site/cli/const.js`-də cəmləşdirilir; bunlara `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` və `DEFAULT_RETRY` daxildir

## Konfiqurasiya faylları

### Tərcümə tapşırığı konfiqurasiyası `i18n.nt`

`webc tran` işə salındıqda və `--dir` göstərilmədikdə, iş qovluğunda `i18n.nt` axtarılır:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Skan ediləcək `i18n` qovluğunun yolu və ya wild-card modeli
- `from`: Mənbə dilinin kodu
- `to`: Hədəf dil kodlarının siyahısı; göstərilmədikdə bütün dəstəklənən dillərə tərcümə edilir

Model interfeysinin konfiqurasiyası `api.nt`, terminlər lüğəti `i18n.term.nt` və tərcümə keş mexanizmi [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) tərəfindən vahid şəkildə idarə olunur.

### Obyekt yaddaşına yükləmə üçün mühit dəyişənləri

`webc i18n --s3` əmrini işə saldıqda dil paketləri [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) vasitəsilə məzmun həşinə əsasən yüklənir. `--suffix` parametri uzantılı obyektə və ya uzantısız obyektə yazılacağını müəyyən edir.
