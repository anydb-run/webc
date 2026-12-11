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

- `hook(replay = false)`：`Set` tabanlı modüler bir abonelik veri yolu olan `[on, emit]` oluşturur; `replay` etkinleştirildiğinde, daha sonraki aboneler en son tetiklenen parametreleri anında alır
- `val(init)`: Duyarlı bir değer oluşturur ve `[get, set, sub]` döndürür; değer değişmediğinde `Object.is` ile bildirimleri otomatik olarak atlar
- `calc(dep_li, fn)`: Bağımlılık sinyalleri listesine göre türetilmiş hesaplama değeri üretir, `[get, unmount, sub]` döndürür
- `bind(src, fn)`: Geri çağırmayı hemen bir kez çalıştırır ve değişikliklere abone olur; aboneliği iptal eden fonksiyonu döndürür
