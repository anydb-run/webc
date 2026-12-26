# Minimalist duyarlı değer kapsayıcısı ve türetilmiş abonelik

Bağımlılıksız, saf fonksiyon tabanlı duyarlı sinyal kapsayıcısı; durum kapsayıcısı, türetilmiş hesaplama ve yan etki bağlama özellikleri sunar.

## Kullanım örnekleri

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Dışa aktarılan arayüzler

- `hook(replay = false)` komutu `[on, emit]` döndürür. Aynı geri çağırma tekrar abone edildiğinde yalnızca bir kez kaydedilir. `replay` etkinleştirildikten sonra yeni aboneler en son tetiklenen parametreleri anında alır.
- `val(init)`: Duyarlı bir değer oluşturur ve `[get, set, sub]` döndürür; değer değişmediğinde `Object.is` ile bildirimleri otomatik olarak atlar
- `calc(dep_li, fn)`: Bağımlılık sinyalleri listesine göre türetilmiş hesaplama değeri üretir, `[get, unmount, sub]` döndürür
- `bind(src, fn)`: Geri çağırmayı hemen bir kez çalıştırır ve değişikliklere abone olur; aboneliği iptal eden fonksiyonu döndürür

## İsteğe bağlı geri çağırmaların kaydedilmesi ve kaydı silinmesi

`setter(apply)`, bir seçenek veya birlikte değiştirilecek bir grup geri çağırma için bir kayıt işlevi oluşturur. Örneğin `let onError` ve `const setOnError = setter((fn) => (onError = fn))`. `setOnError(fn)` çağrıldığında bu kayda ait kaydı silme işlevi döndürülür. Aynı işlev tekrar ayarlandığında eski kaydı silme işlevi yeni kaydı silmez. `setOnError(null)` geri çağırmayı temizler. Çok parametreli kayıtlarda `apply` tüm parametreleri orijinal sırayla alır; kaydı silindiğinde ise tüm grup temizlenir.

## Tek seferlik çağırma seçenekleri

`optionsNew(define, defaults)`, her çağırma için bağımsız seçenekler oluşturur. `define(update)` adlandırılmış ayar yöntemlerinden oluşan bir grup döndürür; `update` mevcut örneği günceller ve kendisini döndürür. Kullanım için [Markdown işleme](https://webc.site/zh/ui/markdown) bölümlerine bakın.

## Sekmeler arası yayın

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)`, tarayıcının yerel `BroadcastChannel` özelliğini kullanır. `post(data)`, aynı kökenden ve aynı ada sahip kanaldaki diğer örneklere mesaj gönderir. Bu örnek kendi gönderdiği mesajları almaz. `on(fn)` ayrılma işlevini döndürür; `close()` kanalı kapatır.
