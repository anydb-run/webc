# Sözlükleri isteğe göre yükle, dili değiştirirken bileşenleri yerinde güncelle

Bileşenler metinlere `$i18n` ile abone olur. Birden fazla bileşen geçerli dili paylaşır; aynı kökene sahip sekmeler `BroadcastChannel` ile senkronize olur. Dil seçme düğmesine ihtiyaç duyulduğunda [I18n](../../../I18n/i18n/zh/README.md) ile birlikte kullanın.

## Dil değiştirme

WebC siteleri ve bağımsız önizlemeler otomatik olarak başlatılır. Uygulamayı kendiniz bir araya getirirken, bileşenleri bağlamadan önce dil listesini ve kaynak dili ayarlayın. Üçüncü parametre atlandığında `init` başlangıç dilini otomatik olarak algılar.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Uygulama kapatılırken önce kendi aboneliğinizi iptal etmek için `un()` çağrılmalı, ardından sekmeler arası kanalı kapatmak, önbelleği temizlemek ve sözlük bağlamayı durdurmak için `unLang()` çağrılmalıdır. Tekrarlanan başlatmalardan sonra eski temizleme işlevi yeni örneği kapatmaz.
- `init(lang_li, source, initial?)`: Kullanılabilir diller listesini ve kaynak dili ayarlar; `initial` atlandığında otomatik algılama yapar ve bir temizleme işlevi döndürür. Parametresiz çağrı dinlemeyi durdurur, kanalı kapatır ve önbelleği boşaltır.
- `LANG` ve `LANG_LI` sırasıyla geçerli dili ve kullanılabilir diller listesini temsil eder.
- `langDetect(lang_li, source, candidate?)` sırasıyla belirtilen dili, yerel depolamayı ve tarayıcı tercihlerini eşleştirir, son olarak kaynak dile veya listenin ilk öğesine geri döner.
- `onLang(fn)` bir dil zaten mevcutsa hemen bir kez çağrılır. Kaldırma sırasında döndürülen `un()` çağrılır.
- `setLang(code)` geçerli dili günceller ve aboneleri bilgilendirir. Aynı dilin tekrar ayarlanması yenileme yapmaz.

## Bileşen metinleri

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` WebC derleyicisi tarafından işlenmelidir. Geri çağırma parametreleri bileşenin kaynak dilindeki `_.nt` anahtarlarına karşılık gelir. Kaldırma sırasında `un()` çağrılır. Çalışma zamanında, dil değiştirilmeden önce veya kaldırıldıktan sonra dönen eski istekler yok sayılır. Geçerli istek başarısız olursa, görüntülenen metin korunur, hata konsola yazdırılır ve başarısız önbellek temizlenir. Bu dil bir sonraki yüklemesinde yeniden istek gönderilebilir. Doğrudan yüklenen veya CDN'den aktarılan bileşenler zaten derlenmiştir.

## Yükleme yöntemleri

- Tüm site için `setPacks(prefix, hash_li)` kullanılır; `hash_li` sırası dil listesiyle aynıdır. `setProdLoad(load)` özel bir yükleyici kaydeder; `load(code)` bir Promise döndürür ve bu Promise, bileşen numaralarına göre sıralanmış iki boyutlu bir dizi olarak çözülür, her bileşenin girdileri derleme sırasına göre dizilir. Yeniden kaydetme, tüm sitenin dil paketi önbelleğini temizler.
- `langWait(code)` tüm sitenin dil paketini önceden yükler. Dil eşleştirme sonucuna göre önbelleği okur, yükleme başarısız olursa hata fırlatır. Geliştirme modunda tek bir bileşenin sözlüğünü önceden yüklemek için `$i18n/dev.js` dosyasından `devWait(comp_key, code)` içe aktarılır.
- `i18nReg(comp_id, apply)` tüm sitenin sözlüğüne abone olur, `i18nComp(meta_url, source, lang_li, base_rel, apply)` bağımsız bileşen sözlüğüne abone olur, `i18nDemo(source, lang_li, prefix, hash_li, apply)` çevrimiçi demo sözlüğüne abone olur. Üçü de bir temizleme işlevi döndürür; `apply` bileşene karşılık gelen girdi dizisini veya nesnesini alır.
- `@webc.site/ui/$i18n/dev.js` ayrıca `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` ve `devWatch(path, refresh = i18nDevDrop)` işlevlerini dışa aktarır. `devWatch` bir durdurma işlevi döndürür ve sayfa gizlendiğinde olay akışını otomatik olarak kapatır. Bileşen kaynak kodu standart olarak `$i18n` kullanır; geliştirme derleyicisi geliştirme girişini otomatik olarak seçer; indirilen sürüm ve CDN sürümü sıcak güncelleme mantığı içermez.
