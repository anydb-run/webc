# Tek satırlık metni yerinde düzenleyin

Kullanıcı adı, takma ad gibi kısa metinler için uygundur. Kurşun kalem simgesine tıklayın veya mevcut değere çift tıklayın; giriş kutusu görüntülenen satırı değiştirir ve orijinal metni seçer. Enter tuşuna basın veya onay simgesine tıklayarak kaydedin; Esc tuşuna basın veya çarpı simgesine tıklayarak iptal edin. Odak başka bir alana taşındığında taslak korunur.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('Kullanıcı Adı', 'Bu kullanıcı adı zaten kullanılıyor')
```

- `rename(value)`, başındaki ve sonundaki boşluklar temizlenmiş metni alır. Başarılı kayıttan sonra `1`, reddedildiğinde `0` döner; ağ hatalarında doğrudan hata fırlatılır. Asenkron dönüş desteklenir.
- Boş içerik gönderilemez. İçerikte değişiklik yapılmamışsa otomatik olarak kapanır. Kayıt başarısız olursa girilen metin korunur; değişiklik yapıldıktan sonra tekrar denenebilir. İsteğe bağlı `onSaved(value)` fonksiyonu yalnızca değişiklik başarıyla uygulandığında çağrılır.
- Son parametre, yerel giriş kutusunun `autocomplete` özelliğidir ve varsayılan değeri `off`'tur.
- `init(title, invalid?)` etiketi ve reddedilme uyarısını günceller. Dil değiştirildiğinde tekrar çağrılabilir; mevcut giriş metni korunur.
- Dış bir düğme ile `start()` çağrılarak düzenleme başlatılabilir. Sayfadan ayrılırken `unmount()` çağrılmalıdır.

Birden fazla giriş kutusu birlikte gönderilecekse, [EditRow](https://webc.site/zh/ui/EditRow) bileşeninin `editForm` özelliği kullanılarak form ayrı bir sayfada bağlanabilir.
