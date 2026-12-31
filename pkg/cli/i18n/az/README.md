# @webc.site/cli

`webc` komanda sətiri aləti; komponent skeletinin qurulması, isti yeniləndirmə debugginəsi, ikiaddımlı müstəqil Web komponentinin qurulması, Git və nisbi yol simvlik linkləri əsasında komponent sinxronizasiyası, çoxdilli tərcümə kompilyasiyası və statik təqdimat saytının qurulmasından məsuliyyət daşıyır

Quraşdırma skripti sayt interfeysindən `@webc.site/site` vasitəsilə istifadə edir. Layihə yoxlama konfiqurasiyası `@webc.site/cli/knip.js` modulundan idxal edilir.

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
# Birinci addım: ui/ qovluğunu oxunaqlı, nisbi yollu və zəruri xarici asılılıqları qoruyan yüklənə bilən komponentlərə çevirmək (dist/dl)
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

# Statik saytı quraşdırıb əvvəlcədən nəzərdən keçirmək
webc site --preview
```

## Komanda sətiri parametrləri

### Sayt yaratmaq

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Yerli alət paketini `--local /path/to/webc` ilə əlaqələndirin. Komponentlər eyni mənbə kodundan yumşaq keçidlə bağlanır; oflayn rejimdə `bun run add --no-pull` əmrini işlədin. Komponent siyahısı və təfərrüat səhifələri tələb olundqda `--pages`-ə `ui` əlavə edin. Yeni komponentlər standart olaraq taslaktır; əvvəlcə `webc dev Alert` ilə sınaqdan keçirin.

### `new <name>`

İlk hərf skelet növünü müəyyən edir. Mövcud qovluqlar üstünə yazılmayacaq.

- `webc new motionCurve` kiçik camelCase adlandırmasını istifadə edir, təmiz skript girişi `_.js` və yayından saxlanan `i18n/<from>/README.md` yaradır.
- `webc new Alert` böyük PascalCase adlandırmasını istifadə edir, komponent girişi, stillər, açıqlama sənədi, komponent termini və müstəqil demo yaradır.

- `<name>`: Zorunlu mövqe parametri, komponentin adı
- `--ui-dir`: Komponent kitabxanasının kök qovluğu, standart `ui`
- `--from`：Mənbə dili, standart olaraq saytın `from` dəyərinə əməl olunur, konfiqurasiya edilmədikdə `zh` istifadə edilir.
- `--cat`: `site/compGroup.js` faylına yazılacaq kateqoriya adı. Standart olaraq kiçik kəmərlə adlandırılmış alətlər `cat_js`, böyük kəmərlə adlandırılmış komponentlər `cat_ui` kateqoriyasına daxil edilir. `.api` adapterləri eyniadlı komponenti izləyir.

### `check`

`webc check` əmri ilə commit hooku eyni üslub vahidlərindən, kod standartlarından, komponent asılılıqlarından, yumşaq keçidlərdən və Knip yoxlamasından istifadə edir. Komponent nümayiş saytı açıq komponentlərin və onların nümayişlərinin qaraçıxıntı məzmundan asılı olub-olmadığını yoxlayır. Yeni komponent yaradarkən və yoxlayarkən `site/compGroup.js` faylındakı `GROUP_LI` massivindən oxunur; şərhlərdəki adlar qeydiyyat hesablanmır.

- `import-cycle` statik idxallar və yenidən ixraclar nəticəsində yaranan qapalı dövrələri siyahıya alır. Dinamik idxallar, `require` çağırışları və mənbə metni və ya ünvan əsasında oxunan resurslar yoxlamaya daxil edilmir.
- `import-layer` qatlar arası istinadları göstərir. Komponentlər sayt, backend və ya qurğusal alətlərə istinad edə bilməz; sayt birbaşa backendə istinad edə bilməz; alət paketləri sayt layihəsinə və ya backendə istinad edə bilməz. Dinamik idxallar da bu sərhədlərə riayət edir.

Layihənin kök kataloqundakı `knip.config.js` faylı paylaşılan konfiqurasiyanı `@webc.site/cli/knip.js` modulundan idxal edir. `siteKnip(import.meta.dirname)` real mövcud quruluş giriş nöqtələrini və marşrutlaşma ilə aktivləşdirilmiş görünüşləri qeydiyyata alır. Knip testləri `package.json` faylındakı `bun test` əsasında müəyyən edir. Komponent nümayişi aktivləşdirildikdən sonra komponent və nümayiş giriş nöqtəsi müstəqil modul kimi siyahıya alınır. Yardımçı funksiyaların hələ də real çağırıcısı olmalıdır.

### `dev [comp]`

Tək komponentin təcridli sınağı və ya nümayiş saytının inkişaf serverini işə salır. `--from` ötürülmədikdə saytın mənbə dili istifadə olunur; müstəqil komponent kitabxanası standart olaraq `zh` istifadə edir.

- `[comp]`: İxtiyari komponent adı; göstərilmədikdə bütün saytın nümayiş xidməti işə salınır
- `--ui-dir`: Komponent kitabxanasının kök qovluğu, standart `ui`
- `--site-dir`: Nümayiş saytının mənbə kodu qovluğu, standart `site`
- `--conf, -c`：sayt konfiqurasiya faylının yolu，standart olaraq `<site-dir>/site.nt` oxunur
- `--from`：Mənbə dili, standart olaraq saytın `from` dəyərinə əməl olunur, konfiqurasiya edilmədikdə `zh` istifadə edilir.
- `--port`: Web sınaq portu, standart dəyər `3000`
- `--host`: Dinləmə hostu, standart `127.0.0.1`

### `dl`

Buraxılış vəziyyəti mənbə dilinə görə `i18n/<from>/README.md` faylında müəyyənləşdirilir. `publish: false` olan komponentlər yüklənmə paketinə daxil edilmir. Açıq komponentlər qəpiyə birbaşa və ya dolayı şəkildə asılıdırsa, əmr çıxış kataloqu təmizlənməzdən əvvəl xəta verir və asılılıq zəncirini sadalayır.

Buraxıla bilən komponentləri oxunaqlı, zəruri xarici asılılıqları qoruyan müstəqil ESM kataloqlarına kompilasiya edir (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, ortaq runtime `_/` və `manifest.json`).

- `--ui-dir`: Komponent kitabxanasının kök qovluğu, standart `ui`
- `--from`：Mənbə dili, standart olaraq saytın `from` dəyərinə əməl olunur, konfiqurasiya edilmədikdə `zh` istifadə edilir.
- `--out`: Çıxış qovluğu, standart `dist/dl`
- `--tran`: Quraşdırmadan əvvəl `tran` artımlı tərcüməsini icra edin, standart `false`

### `pub`

`dl/manifest.json` fayl adları və xülasələri əsasına yükləmə paketini oxuyur, siyahıda olmayan faylları nəzərə almır. Fayl tapılmadığı, yol etibarsız olduğu və ya xülasə uyğunlaşmadığı halda bitir. Kök qovluqda sıxılmış `<Comp>.js` (daxili CSS, deduplikasiya ilə ayrılmış `svg/<hash>.js`, tək komponent qovluqu `i18n/<Comp>/<lang>.js`) və `dl/` alt qovluqu əhatə edən ikiqatlı nəşr paketini yaradır.

- `--dl`: Birinci mərhələli quraşdırmanın nəticə qovluğu, standart `dist/dl`
- `--out`: Yayım pakətinin çıxış qovluğu, standart `dist/pub`
- `--name`: Yaradılan `package.json` paketinin adı, standart `@webc.site/ui`
- `--ver`: Paketin versiya nömrəsini müəyyən edin; göstərilmədikdə cari iş qovluğunun `package.json` faylı oxunur və ya `0.1.0`-a qayıdılır

### `add [comp..]`

Sahib layihənin üst kataloqunda `webc` repozitoriyasını avtomatik klonlayır və ya sürətli şəkildə çəkir (standart `../webc`), layihənin mənbə kodunu, konfiqurasiya edilmiş üslubları və aktivləşdirilmiş daxili görünüşləri skan edir, tələb olunan komponentləri və onların ötürülən asılılıqlarını nisbi yollarla `site.nt` faylının `ext` kataloquna simvolik keçidlə bağlayır. Simvolik keçidləri təmizləyərkən eyni giriş nöqtələri dəstindən istifadə olunur. İş sahəsində göndərilməmiş dəyişikliklər varsa, çəkmə əməliyyatı keçirilir. Çəkmə uğursuz olarsa, xəta göstərilir; yerli surəti aşkar şəkildə seçmək üçün `--no-pull` istifadə oluna bilər.

- `[comp..]`: İxtiyari mövqeyi parametr; tərk ediləndə layihə istinadları avtomatik skan edilir, göstərildikdə verilən komponent və onun ötürülən asılılıqlarına simvlik link qurulur
- `--ext, --out`：Hədəf kataloq, saytın `ext` kataloqunu əvəz edir, konfiqurasiya edilmədikdə `ext/webc` istifadə edilir.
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
- `page` bütün `page/` qovluğunu sayt kök qovluğuna yerləşdirir. Serverin `/zh/doc/dev`-i `/zh/doc/dev.html`-ə xəritələməsi tələb olunur. Sayt daxili keçidlər JSON-u tələbə görə yükləyir. 404, RSS, sayt xəritəsi və ikonlar saxlanılır. Yalnız komponent göstərişi aktivdir və nəşr oluna bilən komponent mövcuddursa `/c/` komponent paketi yaradılır.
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
- `page` ayrıca resurs çıxış qovluğunu təyin etmək üçün `cdn_out` parametrisini qura bilər. Çıxış qovluğu iş qovluğuna nisbətən təyin olunur. Müəyyən qovluqdan istifadə edin; uğurlu quruluşdan sonra bütün qovluq əvəz olunur.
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

Rəsmi quruluş zamanı mənbə dilinə uyğun olaraq yerli və xarici komponentlər seçilir, layihənin kök kataloqu skan edilərkən qaralama faylları eyni şəkildə istisna edilir. Qaralama kataloqu aşkar şəkildə göstərildikdə xəta bildirilir. İnkişaf lüğəti qaralamaları ehtiva edə bilər, lakin yükləmək olmaz. Əmr, dil ilə fayl adları arasındakı uyğunlaşmanı göstərir.

- `--dir`: Skan ediləcək qovluqların siyahısı, standart `['ui']`
- `--from`：Mənbə dili, standart olaraq saytın `from` dəyərinə əməl olunur, konfiqurasiya edilmədikdə `zh` istifadə edilir.
- `--mode`：Kompilyasiya rejimi, `prod`, `comp` və `dev` dəstəklənir, standart `prod`.
- `--suffix`: İstehsal paketi faylının sonluğu; boş sətr olaraq təyin edildikdə sadə has adı çıxışda yaradılır, standart `.js`
- `--out`: yerli çıxış qovluğu; inkişaf rejimində dəstdə `.cache/i18n`, digər rejimlərdə dəstdə `dist/i18n`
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
