# Açılır pencerede Markdown okuma

Kullanıcı sözleşmelerini, yardım belgelerini ve açıklama sayfalarını görüntülemek için `webc add BoxMd` komutunu çalıştırın. Çağırırken Markdown dosyasının adresini iletin.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` bileşeni, [Box](https://webc.site/zh/ui/Box) ve [Md](https://webc.site/zh/ui/Md) bileşenlerini yeniden kullanır. Varsayılan olarak sayfanın kök düğümüne bağlanır; kapatıldığında önceki odağı geri yükler, `await BoxMd(url)` ifadesi `false` döndürür. Açılır pencere yalnızca okuma amaçlıdır; kapatıldığında onay kaydı gönderilmez.

- Bileşen, belge adresine `GET` isteği gönderir; sunucu başarılı olduğunda Markdown metnini doğrudan döndürür. Bileşen gövdeyi `Response.text()` ile okur; ağ hatası veya 2xx dışı bir yanıt durumunda yeniden deneme düğmesi gösterilir.
- Adresteki `$LANG` değişkeni mevcut dile göre değiştirilir; örneğin `/legal/zh/terms.md`. Açılır pencerede dil değiştirildiğinde içerik yeniden yüklenir ve eski istek iptal edilir.
- Belgenin ilk satırındaki birinci düzey başlık, gövdenin üzerinde görüntülenir. Göreceli bağlantılar ve resimler, belgenin dizinini referans alır.
- Açılır pencere, görünüm alanı yüksekliğinin en fazla %76'sını kaplar; gövde kaydırma alanı ise en fazla %68'ini kaplar. Kısa belgeler içeriğe göre daralır, uzun belgeler [Scroll](https://webc.site/zh/ui/Scroll) bileşeninin sanal kaydırma çubuğuyla kaydırılır; sürükleme, fare tekerleği ve dokunmatik kontrol desteklenir.
- Açılır pencere açıldığında hemen [Load](https://webc.site/zh/ui/Load) gösterilir, aynı anda belge istenir ve gerektiğinde işleme ve kaydırma bileşenleri yüklenir. Yükleme başarısız olursa yeniden denenebilir. `Esc` tuşuna basmak yalnızca en üst katmandaki açılır pencereyi kapatır. Manuel kapatma gerektiğinde, `mdDialog(url, dom?)` adlı isimli dışa aktarma kullanılır ve `[result, close]` döndürür. `close()` çağrılarak açılır pencere kapatılır, `await result` ile pencerenin kapanması beklenir.
