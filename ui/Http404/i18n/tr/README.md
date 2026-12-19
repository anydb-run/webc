# 404 hata sayfası bileşeni

Ortalanmış 404 uyarısı ile sıvı camdan yapılmış küçük bir hayaletle etkileşim bileşeni; göz takibi, öfkeli lazer ateşleme ve tıklayınca patlayıp yeniden doğma sürprizi içerir. `setHref` ve `$i18n` ile hedef adresi ve dili yerinde değiştirilebilir.

## Bütünleşme noktaları

Statik siteler için yalnızca ana sayfa adresini iletmeniz yeterlidir. Tek sayfalık uygulamaların geri dönüş işlemini devralması gerektiğinde `onHome(href, event)` sağlanmalıdır. Dil değiştirildikten sonra `setHref(next)` çağrılır, geri çağırma yeni adresi alır. Hata sayfasından ayrılırken `unmount()` çağrılır.

## Kullanım örneği

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parametreler ve dönüş değerleri

- `dom`: Bağlanacak hedef kapsayıcı öğesi
- `home_href`: Ana sayfaya dönüş bağlantı adresi, varsayılan `'/'`
- `onHome(href, event)`: Geri düğmesine tıklamayı kesiştiren isteğe bağlı geri çağırma fonksiyonu (genellikle PJAX yönlendirmelerinde kullanılır)
- Dönüş değeri `[setHref, unmount]`: `setHref(next_href)` geri düğmesi bağlantısını günceller, `unmount()` animasyon döngüsünü, lazer/kanvas katmanını temizler ve bileşeni yok eder
