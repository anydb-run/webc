# @webc.site/rsbuild

WebC için [Rsbuild](https://rsbuild.dev/) derleme eklentisi, stil denetleyicisi ve ortak başlatma kodu oluşturucu.

Stylus derlemesi ile bileşenler arası stil kısıtlama denetimini yükler, bileşen/demo sınırlarına göre `$i18n` makrolarını yeniden yazar, geliştirme ortamında isteğe bağlı dil paketleri ve SSE sıcak yenileme arayüzü sağlar, ayrıca çalışma zamanı yol eşlemeleri ile başlatma kodu oluşturur.

## Kullanım

Örnek [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) dosyasından alınmıştır:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus ve $i18n derleme eklentileriyle yapılandırma oluştur
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Bileşen stil kurallarını doğrular (_.styl dosyalarında bileşenler arası @import yasaktır)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Arayüzler

### rsbuildConf

`rsbuildConf(opts)` tam bir Rsbuild yapılandırma nesnesi üretir:

- Genel seçenekler: `cwd`, `entry`, `out_dir` (varsayılan `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Çıktı ve sayfa seçenekleri: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, olay akışı yolu `I18N_WATCH_PATH` (`'/_i18n_watch'`) ve yardımcı fonksiyonlar `compDirFind`, `devLangLoad` varsayılan girişten dışa aktarılır:

- `.styl` dosyaları dönüştürülmeden önce `stylCheck` çalıştırılır
- `$i18n` içeren `.js` modülleri dönüştürülürken yukarı doğru en yakın `i18n/<from_lang>/_.nt` dosyası bulunur (`demo/` dizin sınırında otomatik olarak kesilir, demo dosyalarının bileşenin kendi terimlerini yanlış kullanmasını önlemek için).
- Üretim modunda ana paket terimleri `manifest` üzerinden derlenerek `i18nReg` olarak çıkar, demo paketleri `demo_manifest` üzerinden derlenerek `i18nComp` olarak çıkar; geliştirme sunucusu dahili olarak `/_i18n/<comp_key>/<lang>.js` isteğe bağlı derleme arayüzü ile `.nt` dosyası izleme SSE gönderimi barındırır.

### boot ve runtimeMapBuild

`@webc.site/rsbuild/boot.js` içinden içe aktarılır:

- `runtimeMapBuild()`：`@webc.site/i18n` ve dahili CSS enjekte edicisinin gerçek yollarını ayrıştırır, eş zamanlı olarak Rsbuild `alias` ile `dl` derlemesi için gereken `dl_map` yapısını döndürür
- `i18nBootCode(opts)`: Paylaşılan `langConf` ile `/_i18n_watch` geliştirme izleme başlatma kodunu oluşturur.

### stylCheck ve stylCompile

`@webc.site/rsbuild/stylCheck.js` dosyasından içe aktarılır:

- `stylCheck(code, file_path)`: `/_.styl` ile biten tüm dosyalarda `@import` kurallarının olup olmadığını denetler; bileşenler arası referanslar bulunduğunda yapılandırılmış bir hata atar ve `_.js` içinden içe aktarma yapılmasını önerir
- `stylCompile(code, file_path, compress = false)`: Önce `stylCheck` işlemini yürütür, ardından [Stylus](https://stylus-lang.com/) kullanarak saf CSS dizesine derler
