# @webc.site/cli

`webc` sətir komandası aləti; komponent skeletlərinin yaradılması, isti yeniləmə ilə sınaq, iki mərhələli müstəqil Web komponentlərinin qurulması, sıfır npm ilə komponentlərin yüklənməsi və quraşdırılması, çoxdilli tərcümə və kompilyasiya, statik nümayiş saytının qurulması funksiyalarını yerinə yetirir.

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

`webc add api` əmrini işə salaraq sayt sorğuları, doğrulama kodları və giriş pop-upları üçün standart konfiqurasiyaları quraşdırır. İlkinləşdirmədə iştirak edən hər modul öz `default.js` faylını saxlayır; yerli dəyişikliklərdən sonra quraşdırma təkrarlanarsa, bu dəyişikliklər qorunub saxlanılır. `--force` istifadə olunduqda yerli dəyişikliklər əvəz edilir. Ətraflı məlumat üçün [Bütün saytın ilkinləşdirilməsi](https://webc.site/zh/ui/api) bölməsinə baxın.

İki addımda müstəqil komponent qurur və hədəf qovluğa endirir.

```sh
# Birinci mərhələ: ui/ qovluğunu oxunaqlı, nisbi yollu və npm asılılığı olmayan endirilə bilən komponentə (dist/dl) kompilyasiya edin
webc dl

# İkinci mərhələ: dist/dl qovluğundan CDN/npm üçün yayımlanacaq sıxılmış və onlayn URL importu mümkün olan məhsullar (dist/pub) yaradın
webc pub

# Standart npm CDN-dən Copy və onun asılı komponentlərini src/ui qovluğuna endirin (package.json dəyişdirilmir)
webc add Copy

# İhtiyaca görə yalnız müəyyən edilmiş dili endirin və mənbəni və ya çıxış qovluğunu fərdiləşdirin
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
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

Göstərilən komponent qovluğunda sırf funksional komponent skeleti yaradın, eyni zamanda `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` və `demo/i18n/<from>/_.nt` fayllarını yaradın.

- `<name>`: Zorunlu mövqe parametri, komponentin adı
- `--ui-dir`: Komponent kitabxanasının kök qovluğu, standart `ui`
- `--from`: Mənbə dilinin kodu, standart `zh`

### `dev [comp]`

Tək komponent üçün izolyasiya olunmuş sınaq və ya nümayiş saytının inkişaf serverini işə salın。

- `[comp]`: İxtiyari komponent adı; göstərilmədikdə bütün saytın nümayiş xidməti işə salınır
- `--ui-dir`: Komponent kitabxanasının kök qovluğu, standart `ui`
- `--site-dir`: Nümayiş saytının mənbə kodu qovluğu, standart `site`
- `--conf, -c`：sayt konfiqurasiya faylının yolu，standart olaraq `<site-dir>/site.nt` oxunur
- `--from`: Mənbə dilinin kodu, standart `zh`
- `--ext`：sayt marşrutlarının uzantısını əvəz edin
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

### `add <comp..>`

Birinci mərhələli `dl` məhsulundan npm asılılığı olmayan komponentləri və ötürülən asılılıqları hədəf qovluğa endirin; hostun `package.json` faylını dəyişdirməyin və çıxış qovluğunda yerli əl ilə dəyişdirilmiş faylları qoruyan `cache.csv` faylını saxlayın (yerli dəyişiklik aşkar edildikdə standart olaraq keçirilir və üstünə yazılmır).

- `<comp..>`: Zorunlu mövqe parametrləri; komponent adı (`Copy`), paketin tam adı (`@scope/pkg@ver/Comp`) və ya onlayn URL dəstəklənir
- `--from, --src`：komponentin mənbəyi，npm paket adı、lokal qovluq və ya uzaq HTTP ünvanı dəstəklənir，standart olaraq `@webc.site/ui`
- `-o, --out`: Hədəf yazma qovluğu, standart `src/ui`
- `--lang`: Endiriləcək dil kodlarının siyahısını müəyyən edin (geri qayıdış mənbə dili həmişə saxlanılır; göstərilmədikdə bütün mövcud dillər endirilir)
- `--force`: Yerli əl ilə dəyişdirilmiş fayllar mövcud olduqda zorla üstünə yazın, standart `false`

Çoxdilli komponentlər nisbi idxal vasitəsilə `$i18n/_.js` asılılığından istifadə edirlər. `webc dl` komponentin giriş faylını, girişin istinad etdiyi köməkçi JS modullarını və `default.js` faylındakı `$i18n` makrolarını kompilyasiya edir. `webc add` bu modulu avtomatik quraşdırır; ayrıca quraşdırmaq üçün `webc add '$i18n'` əmrindən istifadə edin. CDN-ə yayımlandıqdan sonra müvafiq fayl `$i18n.js` adlanır.

### `site [mode]`

Quraşdırma rejimini seçmək üçün `webc site app`, `webc site page` və ya `webc site s3` əmrlərindən istifadə edin. Rejim göstərilmədikdə `page` qurulur. Repozitoriyada `webc site` əvəzinə `bun site` istifadə etmək olar.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- `app` mobil WebView üçün uyğundur. Giriş nöqtəsi `#/zh/doc/dev` formatında marşrutdan istifadə edir. Səhifə məlumatları, nümunələr, terminlər və kod asılılıqları vahid bir JS faylına daxildir. Üslublar paketin daxilində yerləşdirilir və sistem şriftlərindən istifadə olunur. Biznes interfeysləri yenə də tətbiq tərəfindən təmin edilir.
- `page` bütün `page/` qovluğunu saytın kök qovluğuna yerləşdirir. Hər marşrut üçün standart olaraq müvafiq qovluqda `index.html` yaradılır; `/zh/doc/dev` ünvanına daxil olduqda əvvəlcədən render edilmiş sənədi oxumaq mümkündür. Sayt daxilində keçidlər JSON fayllarını tələb üzrə yükləyir. 404 səhifəsi, RSS, sayt xəritəsi, ikonlar və `/c/` komponent paketi qorunub saxlanılır.
- `s3` əvvəlcə `assets/` altındakı obyektləri `mime.json`-də göstərilən Content-Type əsasında ayrıca resurs domeninə yükləyir, sonra `www/` qovluğunu yayımlayır. Resurs domeni əsas saytın onun üzərindən məlumat oxumasına icazə verməli, əsas saytın Cookie domenləri isə resurs domenini əhatə etməməlidir. HTML və SEO faylları əsas saytda qalır.

Yayımlama parametrlərini `site/site.nt` faylına yazın; rejim dəyişdirilərkən yalnız rejim adı ötürülür.

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` üç rejimin hamısı üçün ortaq çıxış kök qovluğudur. `ui_dir` komponent kitabxanasının qovluğunu, `from` isə mənbə dilini müəyyən edir.
- `page.prefix` resurs yolunu müəyyən edir; standart dəyər `/a/`-dır. Bu dəyər `/static/` kimi dəyişdirildikdə resurslar `page/static/` qovluğuna da yazılır.
- `s3.prefix` sahəsinə ayrıca resurs domenini və yolunu daxil edin. Yayımlamadan əvvəl nümunə domenləri öz domenlərinizlə əvəz edin. `s3.extensionless` parametri `false` olaraq təyin edildikdə müxtəlif fayl növlərinin orijinal uzantıları qorunub saxlanılır.
- Hər iki veb-səhifə rejimində səhifə uzantılarını qorumaq üçün `ext: .html` təyin etmək, ayrıca resurs çıxış qovluğunu göstərmək üçün isə `cdn_out` parametrdən istifadə etmək olar. Çıxış qovluğu iş qovluğuna nəzərən həll edilir; quraşdırma zamanı təmizlənəcəyi üçün ayrıca qovluqdan istifadə edin.
- Üst səviyyədə `tran: true` təyin etsəniz, quraşdırmadan əvvəl artımlı tərcüməni işə sala bilərsiniz; bu funksiya standart olaraq söndürülmüşdür.

`publish` `site.nt` ilə eyni qovluqda yerləşən JS konfiqurasiya faylını göstərir və quraşdırma zamanı yüklənir. Aşağıdakı nümunədə Page asılılıqları paketə daxil edir, S3 isə `icode` modulunun müəyyən edilmiş versiyasını jsDelivr-dən yükləyir. Page də eyni xəritələmədən istifadə edirsə, ixrac obyektinə `page: { importmap }` əlavə edin.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- `importmap` açarları modullara dəqiq uyğunlaşa və ya sonu `/` ilə bitən paket prefiksləri vasitəsilə alt yollarla uyğunlaşa bilər. Prefiks xəritələməsinin dəyərləri də `/` ilə bitməlidir. Xəritələmə göstərilmədikdə yerli asılılıqlar paketlənir. App bütün hallarda asılılıqları paketləyir.
- Standart olaraq fayllar yalnız disyə yazılır. Quraşdırma zamanı yükləmə aparmaq üçün JS konfiqurasiyasındakı `s3` obyektinə `async upload(key, buf, mime)` əlavə edin. `buf` məlumatını `prefix + key` ilə uyğun gələn obyektdə olduğu kimi yazın və Content-Type-u `mime` kimi təyin edin. Quraşdırıcı yükləmənin tamamlanmasını gözləyir; yükləmə uğursuz olarsa, istisna atılmalıdır. Qaytarılan dəyər adlandırma prosesinə təsir etmir.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })` əmrində `comp` standart olaraq boş, `port` `3000` və `host` `127.0.0.1` qiymətini alır. `{ web, url }` obyektini qaytarır; bütün sayt rejimində normalaşdırılmış `conf` da daxil edilir.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })` əmrində standart çıxış `dist/dl` kataloğudur. `{ out_dir, comp_li, manifest }` obyektini qaytarır.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })` əmrində standart olaraq `dist/dl` kataloqundan məlumat oxuyur və `dist/pub` kataloğuna çıxış yaradır. Paket adı `@webc.site/ui` olur. `{ out_dir, name, version, comp_li }` obyektini qaytarır.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })` əmrində standart mənbə `@webc.site/ui`, çıxış isə `src/ui` kataloğudur. `fetchFn` şəbəkə sorğularını əvəz edə bilər, `cdn_li` isə CDN hostlarının siyahısını müəyyənləşdirir. `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }` obyektini qaytarır.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })` əmrində standart olaraq `['ui']` kataloqu skan edilir, rejim `prod`, çıxış isə `dist/i18n` kataloğudur. `{ manifest, lang_map, asset_li, diag_li }` obyektini qaytarır.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })` əmrində `clear` `true` olduqda `{ cleared }` obyektini qaytarır, əks halda SDK-nın tərcümə nəticələrini qaytarır. `on_progress(ev)` proqres hadisələrini qəbul edir; hadisə sahələrinə `kind`, `done`, `total`, `hit`, `fail`, `out` və `msg` daxildir. Modul həmçinin `progressRender(plain, out)` funksiyasını ixrac edir və proqres təsviri üçün geri çağırma funksiyasını qaytarır.
- `cmd/site.js`: `site(cwd)` tərcümə geri çağırması və komponent yayımı geri çağırması konfiqurasiya edilmiş sayt qurma tapşırığını qaytarır. Bundan sonra zəncirvari qurğular təyin edilə və `build()` metodu çağırıla bilər.

Seçimlərin standart qiymətləri `@webc.site/cli/const.js` faylında cəmlənib. Bunlara `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` və `DEFAULT_RETRY` daxildir.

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
