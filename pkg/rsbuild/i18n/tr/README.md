# @webc.site/rsbuild

Web ve [Lynx](https://lynxjs.org/) çift platformlu derlemeyi birleştiren [Rsbuild](https://rsbuild.dev/) eklenti seti ve geliştirme sunucusu ara katman yazılımı.

Stylus derlemesi ve bileşenler arası stil kısıtlamalarını denetlemekten, `$i18n` makrolarını gerçek zamanlı olarak yeniden yazmaktan, geliştirme sırasında dil paketi istek arayüzü ve dosya değişiklikleri için sıcak yenileme sağlamaktan, ayrıca bileşen gösterim sitesi kaynak dizini arayüzünü sunmaktan sorumludur.

## Kullanım

Örnek [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) dosyasından alınmıştır:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Gösterim sitesi geliştirme ara katman yazılımı içeren Web Rsbuild yapılandırmasını oluşturur
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE yeniden yükleme kanalı içeren Lynx Rsbuild yapılandırmasını oluşturur
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Bileşen stil kurallarını doğrular (_.styl dosyalarında bileşenler arası @import yasaktır)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Arayüzler

### rsbuildConf

`await rsbuildConf(opts)` tam bir Rsbuild yapılandırma nesnesi oluşturur:

- Genel seçenekler: `cwd`, `target` (`'web'` veya `'lynx'`), `entry`, `out_dir` (varsayılan `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web'e özgü seçenekler: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- `target: 'lynx'` seçildiğinde [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) paketi yüklenir; `@webc.site/web`, `clip.js` ve `scroll.js` otomatik olarak [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) içindeki ilgili uygulamalara yönlendirilir ve `all-in-one` paket ayırma stratejisi yapılandırılır

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` ve kalıcı olay akışı yolu `I18N_WATCH_PATH`（`'/_i18n_watch'`）varsayılan giriş noktasından dışa aktarılır:

- `.styl` dosyaları dönüştürülmeden önce `stylCheck` çalıştırılır
- `$i18n` içeren `.js` modülleri dönüştürülürken, yukarı yönde bileşenin `i18n/<from_lang>/_.nt` dosyası bulunur ve `i18nTransform` çağrılır
- Geliştirme sunucusu, isteğe bağlı derleme arayüzü için `/_i18n/<comp_key>/<lang>.js` ve `.nt` dosyalarını izleyen SSE iletimleri dahili olarak barındırır

### stylCheck ve stylCompile

`@webc.site/rsbuild/stylCheck.js` dosyasından içe aktarılır:

- `stylCheck(code, file_path)`: `/_.styl` ile biten tüm dosyalarda `@import` kurallarının olup olmadığını denetler; bileşenler arası referanslar bulunduğunda yapılandırılmış bir hata atar ve `_.js` içinden içe aktarma yapılmasını önerir
- `stylCompile(code, file_path, compress = false)`: Önce `stylCheck` işlemini yürütür, ardından [Stylus](https://stylus-lang.com/) kullanarak saf CSS dizesine derler

### pluginLynxReload ve lanIpFind

`@webc.site/rsbuild/lynxReload.js` dosyasından içe aktarılır:

- `pluginLynxReload()`: `RELOAD_PATH`（`'/_webc_reload'`）SSE uç noktasını kaydeder; her Lynx artımlı ve hatasız derlemeden sonra ana istemciye `data: reload` mesajı gönderir
- `lanIpFind()`: Mobil cihazların QR kodu okutması veya hata ayıklama adresini girmesi için yerel makinenin ilk döngüsel olmayan IPv4 yerel ağ adresini döndürür

### Gösterim sitesi araçları ve eklentileri

`@webc.site/rsbuild/site.js` dosyasından içe aktarılır:

- `pluginSite({ cwd, ui_dir, from_lang })`: Gösterim sitesi geliştirme modunda `/ls/<lang>.json` ve `/doc/<Comp>/<lang>.md` isteklerini yakalar, bileşen listesini ve dokümantasyonunu dinamik olarak döndürür
- Yardımcı dışa aktarımlar: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
