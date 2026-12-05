# @webc.site/i18n

Web ve [Lynx](https://lynxjs.org/) arasında çalışan, hafif, çok dilli bir çalışma zamanı durumu yönetimi ve isteğe bağlı yükleyicidir.

`globalThis[Symbol.for('webc:i18n')]` aracılığıyla gerçek zamanlı bir durum veri yolu paylaşarak, birden fazla çevrimiçi içe aktarılan bileşenin veya karma yükleme örneğinin mevcut sekmede dil değiştirme işlemlerini anında senkronize etmesini sağlar. Ayrıca `BroadcastChannel` aracılığıyla aynı kök menzile sahip diğer sekmelerle de senkronize edilebilir.

## Kullanım

Örnek [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js) dosyasından alınmıştır:

```js
import {
  LANG,
  i18nReg,
  i18nReset,
  langConf,
  langSet,
  onLang
} from '@webc.site/i18n'

const PACKS = {
    zh: [['Hoş geldiniz', ['Merhaba, ', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Desteklenen dilleri, başlangıç dilini ve asenkron dil paketi yükleyicisini yapılandırın
langConf({
  lang_li: ['zh', 'en'],
  lang: 'zh',
  prod_load: async (code) => PACKS[code]
})

const unWatch = onLang((code) => console.log('lang:', code)),
  unComp = i18nReg(0, ([title, greet]) => {
    console.log(LANG, '->', title, '|', greet('WebC'))
  })

await tick()
// Dil değiştirildiğinde hedef dil paketi otomatik olarak çekilir ve etkinleştirilmiş bileşen geri çağırmaları yeniden çalıştırılır
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Arayüzler

### Durum Değişkenleri

- `LANG`: Yalnızca okunur; şu anda etkin olan dil kodunu dışa aktarır
- `LANG_LI`: Yalnızca okunur; yapılandırmadaki tüm kullanılabilir dil listesini dışa aktarır

### langConf

`langConf(opts)`: Çalışma zamanı yapılandırmasını başlatır veya günceller. İsimlendirilmiş yapılandırma nesnelerini kabul eder:

- `lang_li`: Kullanılabilir dil kodları dizisi
- `lang`: Zorla belirlenen başlangıç dili; belirtilmezse sırasıyla `localStorage.L`, `lang_li[0]` okunur veya `'zh'` değerine geri dönülür
- `from_lang`: Geri dönülecek kaynak dil kodu
- `lang_map`: Dil kodlarını üretim dil paketi adreslerine eşleyen bir nesne
- `base`: Üretim paketleri için göreceli yol öneki, varsayılan `'/'`
- `dev_base`: Geliştirme modunda bileşenlere göre çekme yolu öneki, varsayılan `'/_i18n/'`
- `prod_load` / `dev_load`: Özel asenkron yükleyiciler; iş parçacıkları arası köprüleme veya bellek testleri için uygundur

### langSet

`langSet(code)`: Mevcut dili değiştirir, yerel depolamayı günceller ve `BroadcastChannel('webc:lang')` aracılığıyla aynı kök menzile sahip diğer sekmelerle senkronize eder, ardından tüm abone olanları bilgilendirir.

### onLang

`onLang(fn)`: Küresel bir dil değişikliği geri çağırma işlevi kaydeder; `LANG` zaten başlatılmışsa hemen bir kez çalıştırılır ve ayrılma işlevini döndürür.

### $i18n

Derleme zamanı yer tutucu işlevi. [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) ile dönüştürülmeden çalışma zamanında doğrudan çağrıldığında bir istisna atar.

### Derlenmiş Ürün Çalışma Zamanı Arayüzleri

Aşağıdaki işlevler derleme eklentileri veya bağımsız bileşen paketleyicileri tarafından otomatik olarak oluşturulur:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: Bağımsız dışa aktarımlar ve çevrimiçi URL bileşenleri için kendi kendine yeten isteğe bağlı yükleme bağlamasıdır; `langConf` açıkça çağrılmazsa, başlangıç dilini sırasıyla `localStorage.L`, `navigator.language` ve `from_lang` üzerinden eşleştirir, dili `new URL(base_rel + lang + '.js', meta_url)` ile yükler ve önbelleğe alır
- `i18nReg(comp_id, apply)`: Üretim tam paket modunda bileşen kimliğini bağlar; tam paketi çektikten sonra `bundle_li[comp_id]` aracılığıyla `apply` işlevini çağırır ve eşzamanlı karışık sıralamalı geçersiz kılmaları önlemek için istek sıra numarası kullanır
- `i18nDev(comp_key, apply)`: Geliştirme modunda `comp_key` aracılığıyla tek bir bileşen girdisini çeker ve sürüm numarası yenileme kancasını kaydeder
- `i18nDevDrop(comp_key)`: Geliştirme modunda bileşen sürüm numarasını artırır, bu bileşenin önbelleğini temizler ve mevcut girdiyi hemen yeniden çeker
- `devUrl(comp_key, code)`: `?v=` önbellek kırma parametresi içeren geliştirme paketi istek URL'sini hesaplar
- `i18nApply(code, bundle_li)`: Lynx ana iş parçacığı tarafından arka plandan gelen veriler alındıktan sonra üretim önbelleğine enjekte edilir ve dil uygulanır
- `i18nReset()`: Çalışma zamanı önbelleğini sıfırlar, `BroadcastChannel`'ı kapatır ve abone olma ile yapılandırma durumunu temizler; birim testleri için izolasyon amacıyla kullanılır

### tplBind

`@webc.site/i18n/tpl.js` dosyasından içe aktarılır:

- `tplBind(entry_li)`: Lynx'in sıkıştırılmış parça dizisini (normal tamsayılar orijinal parametre interpolasyon indislerini, tek elemanlı diziler `[idx]` ise HTML kaçışlı interpolasyonları temsil eder) çağrılabilir bir dize veya kapalı fonksiyon olarak bağlar.
