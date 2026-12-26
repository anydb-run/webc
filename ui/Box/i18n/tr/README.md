# Modal açılır pencere (arka plan maskesi, kapatma düğmesi ve Esc ile kapatma desteği)

Açılır pencere ortalanarak görüntülenir ve kart içeriği özelleştirilebilir. Kartın altındaki dairesel kapatma düğmesine veya perdeye tıklanarak kapatılabilir. Birden fazla açılır pencere üst üste bindirildiğinde `Esc` yalnızca en üsttekini kapatır.

## Gömülü kartlar

`boxCard(cls?)` çağrılarak açılır pencerelerle aynı görünüme sahip kart oluşturulur. `$add(dom, card)` ile sayfaya eklenir; içeriği çağıran taraf tarafından bağlanır. Gömülü kartlarda perde, kapatma düğmesi veya klavye dinleyici yoktur; form önizlemesi için uygundur.

## Bağlanmış açılır pencereler

- [Confirm](https://webc.site/zh/ui/Confirm) `await Confirm(başlık, açıklama)` ile kullanıcı onayı beklenir.
- [BoxMd](https://webc.site/zh/ui/BoxMd) `await BoxMd(url)` ile Markdown belgesi görüntülenir.
- [Auth](https://webc.site/zh/ui/Auth) hesap yönetimini başlatır ve ihtiyaç duyulan giriş yöntemlerini kaydettirdikten sonra doğrudan `await authOpen()` çağrılır.
- [Captcha](https://webc.site/zh/ui/Captcha) `const [, open] = init(load, submit)` kullanılır, ardından `await open()` çağrılır.
- [I18n](https://webc.site/zh/ui/I18n) ve [Search](https://webc.site/zh/ui/Search) sırasıyla `i18nOpen` ve `searchOpen` sağlar; çağrıldıktan sonra manuel kapatma fonksiyonu döndürür.

## Kullanıcı eylemini bekleme

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Onayla'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` içinde `done()` çağrıldığında onaylandığı belirtilir ve `true` döndürülür. Perde, kapatma düğmesi, Esc veya iptal sinyali durumunda `false` döndürülür. Kapatma sırasında önce içerik ayrılır, önceki odak geri yüklenir ve ardından bekleme sonlandırılır.

## Açılır pencereleri ve sonuçları yönetme

- `boxDialog(render, cls, dom?)` `[result, close]` döndürür. `done(value)` çağrılarak tamamlanır ve iş sonucu döndürülür; `close()` ile kapatıldığında `await result` `false` değerini alır.
- `boxScope(dialog)` `[open, dismiss]` döndürür. `await open(...args)` ile sonuç beklenir. Ait olduğu sayfa kaldırılırken `dismiss()` çağrıldığında yalnızca o sayfada açılan pencereler kapatılır; gönderilmiş işlemler yürütülmeye devam eder.

## Kapatmayı manuel olarak kontrol etme

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Uyarı içeriği')
  $add(card, title)
  return () => {}
})
```

## Parametre açıklaması

- Varsayılan dışa aktarım olan `Box(render, dom?, cls?, onClose?, closable?)` manuel kapatma fonksiyonu `close()` döndürür.
- `render(card, boxClose)`：Açılır pencere içeriğini bağlar ve temizlik kapakçısını döndürebilir
- `dom`: Bağlanacak hedef kapsayıcı, varsayılan olarak `$root()` kullanılır
- Kök düğüm `.Box`'a eklenen ek sınıf adı (örneğin `Wide` geniş açılır pencere)
- `onClose`: Açılır pencere kapatıldıktan sonraki bildirim geri çağırma işlevi
- `closable`: Perde, kapatma düğmesi ve `Esc` ile kapatmanın izin verilip verilmeyeceğini belirtir; varsayılan `true`
