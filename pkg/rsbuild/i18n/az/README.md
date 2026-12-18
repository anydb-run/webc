# @webc.site/rsbuild

WebC üçün [Rsbuild](https://rsbuild.dev/) kompilyasiya plagini, stil yoxlayıcısı və ümumi başlanğıc kodu yaradıcısı.

Stylus kompilyasiyasının və komponentlər arası stil məhdudiyyətlərinin yoxlanmasını üzənlər, `$i18n` makrolarını komponent/demonstrasiya sərhədlərinə uyğun yenidən yazır, inkişaf mərhələsində tələb üzrə dil paketləri və SSE isti yeniləmə interfeysi təqdim edir, həmçinin işləmə zamanı yol xəritəsi və başlanğıc kodu yaradır.

## İstifadə

Demo [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) faylından:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus və $i18n kompilyasiya plaginləri ilə konfiqurasiya yaradır
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Komponent stil qaydalarını yoxlama (_.styl-də komponentlərarası @import qadağandır)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## İnterfeys

### rsbuildConf

`rsbuildConf(opts = {})` Rsbuild üçün tam konfiqurasiya obyektini yaradır:

- `cwd`: layihənin kök qovluğu, standart olaraq `process.cwd()`.
- `entry`: Rsbuild giriş obyekti, məsələn `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: çıxış qovluğu, `cwd`-yə nisbi, standart olaraq `'dist'`.
- `html_template`: səhifə şablonunun yolu, yalnız HTML plagini deaktiv edilmədikdə işləyir.
- `asset_prefix`: resurs ünvanlarının prefiksi, göstərilmədikdə Rsbuild-in standart qiymətindən istifadə olunur.
- `clean_dist`: quruluşdan əvvəl çıxış qovluğunun təmizlənməsi, standart olaraq prod rejimində aktivləşir.
- `flat_hash`: `true` olaraq təyin edildikdə resurslar çıxışın kök qovluğuna düz yerləşdirilir, 12 simvollu məzmun həşşi və `flat_ext_li` ilə müəyyən edilmiş sonluqlardan istifadə edilir. Nümayiş önizləməsi və sayt quruluşu bu rejimdən istifadə edir.
- `single_bundle`: `true` olaraq təyin edildikdə asinxron kod blokları
- `imports`: Xarici asılılıqlar xəritəsi; açarlar modul adı və ya sonunda `/` olan prefikstir, uyğun idxallar orijinal ESM xarici idxalı kimi saxlanılır.
- `flat_ext_li`: `flat_hash` rejimində `[js, css, font, svg, png]` şəkilçi siyahısı; standart dəyər `['.js', '.css', '.woff2', '.svg', '.png']`-dir.
- `from_lang`: Mənbə dili; standart dəyər `zh`-dir.
- `is_prod`: İstehsal rejiminin aktivləşdirilib-aktivləşdirilməməsi; standart dəyər `false`-dir. Aktivləşdirildikdə `mode: 'production'` təyin olunur və plaginə ötürülür.
- `manifest` və `demo_manifest`: İstehsal rejimində dil paketlərinin siyahısı; `i18nReg` və `i18nDemo`-nun yaradılmasında istifadə olunur.
- `define`: Kompilyasiya zamanı sabitlərin əvəz edilməsi cədvəli.
- `disable_html`: `true` təyin edildikdə HTML plagini söndürülür.
- `emit_manifest`: `true` təyin edildikdə Rsbuild siyahı faylı yaradılır.
- `onI18n`: Lüğət yeniləmə geri çağırması `onI18n(comp_key)`; göstərilmədikdə yeniləmə SSE vasitəsilə yayımlanır.
- `extra_plugins`: WebC plaginlərindən sonra əlavə edilən Rsbuild plaginləri siyahısı.
- `extra_alias`: İşləmə zamanı aliaslardan sonra əlavə edilən və daxili xəritələməni əvəz edə bilən yol aliasları.

Konfiqurasiya sabit olaraq `web` mühitindən istifadə edir; izləmə zamanı `.git`, `node_modules` və istənilən səviyyədəki `i18n` qovluqları nəzərə alınmır.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` standart giriş nöqtəsindən ixrac olunur; bütün sahələr istisna edilə bilər. `cwd` standart dəyəri `process.cwd()`, `from_lang` standart dəyəri

İnkişaf sorğusu prefiksi `DEV_I18N_PREFIX` və hadisələr axını yolu `I18N_WATCH_PATH` `@webc.site/rsbuild/const.js`-dən ixrac olunur və müvafiq olaraq `/_i18n/` və `/_i18n_watch` qiymətlərinə malikdir. Pluginin davranışları:

- `.styl` çevrilməzdən əvvəl `stylCheck` icra olunur, sonra `@1-/stylus` vasitəsilə kompilyasiya edilir.
- `.pug` şablonları brauzer tərəfində DOM yeniləmə modullarına kompilyasiya olunur.
- `@webc.site/compile`-in `i18nFile` funksiyası ilə `$i18n` makrosunu idxal edən modullar çevrilir; ən yaxın `i18n/<from_lang>/_.nt` yuxarı doğru axtarılar və `demo/` kataloqu sərhədində avtomatik kəsilir ki, nümayiş faylları komponentin öz terminlərindən sərhədi ötürərək səhvən istifadə etməsin.
- İstehsal rejimində əsas paket terminləri `manifest` vasitəsilə `i18nReg`-ə kompilyasiya olunur, nümayiş paketi terminləri isə `demo_manifest` vasitəsilə `i18nDemo`-ya kompilyasiya olunur.
- İnkişaf serveri `/_i18n/<comp_key>/<lang>.js` üzrə tələb əsaslı kompilyasiya interfeysini və `/_i18n_watch` SSE ötürməsini təmin edir. `.nt` fayllarındakı dəyişikliklər izləndikdən sonra `onI18n(comp_key)` çağırılır; göstərilmədikdə SSE müştərilərinə yayım edilir.

### boot və runtimeMapBuild

`@webc.site/rsbuild/boot.js` modulundan idxal olunur:

- `runtimeMapBuild()`: `@webc.site/rsbuild/css.js` və `@webc.site/pugc/rt.js`-in real yollarını təhlil edir, `{ alias, dl_map }` qaytarır. `alias` Rsbuild-in zamanında idxalları həll etməsi üçün, `dl_map` isə modul adlarını `[endirmə faylı adı, mütləq yol]` cütünə xəritələyir.
- `i18nBootCode(opts)`: Dil açılış kodu sətrini yaradır. `opts` aşağıdakı sahələri dəstəkləyir:
  - `ui_root`: Komponentlər kataloqu, `ui/$i18n/_.js` yerini müəyyənləşdirmək üçün istifadə olunur.
  - `lang_li`: Mövcud dillər siyahısı.
  - `from_lang`: Mənbə dili, standart olaraq boş sətirdir.
  - `lang_expr`: İlkin dil kimi ötürülən ifadə sətri; göstərilmədikdə zamanında müəyyənləşdirilir.
  - `lang_hash_li`: Bütün saytın dil paketlərinin həş siyahısı; ötürüldükdə `setPacks(lang_base, lang_hash_li)` yaradılır.
  - `lang_base`: Dil paketləri prefiksi, standart olaraq `'/'`.
  - `dev_watch`: `true` kimi təyin edildikdə `$i18n/dev.js`-dən `devWatch` idxal edilir və isti yeniləmə hadisələr axınına qoşulur.

### stylCheck və stylCompile

`@webc.site/rsbuild/stylCheck.js`-dən import olunur:

- `stylCheck(code, file_path)`：`/_.styl` ilə bitən bütün fayllarda `@import` qaydalarının olub-olmadığını yoxlayır; komponentlər arası istinad aşkar edildikdə `[10, message]` strukturlaşdırılmış xətası atır və `_.js` faylında idxal etməyi tövsiyə edir.
- `stylCompile(code, file_path)`：Əvvəlcə `stylCheck` işlədir, sonra `@1-/stylus` vasitəsilə yerli iç-içəliyi saxlayan CSS sətrinə kompilyasiya edir. İnkişaf önizləməsi, sayt qurulması və komponent paylanması bu girişdən birgə istifadə edir.

### Üslub inyeksiyası və hadisə axını

- `css(txt, root = globalThis.document)`: `@webc.site/rsbuild/css.js` modulundan idxal edilir. Üslub mətnini göstərilən sənədə və ya Shadow Root-a daxil edir, konteyner üzrə təkrarlanmaları aradan qaldırır, daxil edilmiş `CSSStyleSheet` və ya `<style>` elementini qaytarır; təkrar və ya etibarsız olduqda `null` qaytarır.
- `cssLoad(url, doc = globalThis.document)`: Sənədə `url` ünvanına istinad edən üslub cədvəli keçidini daxil edir, ünvan üzrə təkrarlanmaları aradan qaldırır, `<link>` elementini və ya `null` qaytarır.
- `sseHub()`: `@webc.site/rsbuild/sse.js` modulundan idxal edilir, `{ serve, broadcast, close }` qaytarır. `serve(req, res)` SSE cavabını idarəetməyə götürür, `broadcast(data = 'reload')` mesajı yayımlayır, `close()` isə bütün müştəriləri bağlayaraq təmizləyir.
