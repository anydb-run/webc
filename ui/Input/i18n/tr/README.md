# Kayan etiketli likit cam giriş alanı

Saf CSS ile uygulanan kayan etiketli giriş alanıdır. Giriş yapılmadığında etiket ortalanarak yer tutucu ipucu olarak görünür; odaklandığında veya içerik bulunduğunda ise pürüzsüzce küçülerek yukarıya, üst etiket konumuna taşınır. Ayrıca dil değiştirildiğinde giriş içeriği ve odaklanma durumu kaybolmadan etiket ile ipuçlarının mevcut konumda güncellenmesini sağlayan hafif bir bağlama fonksiyonu da sunar.

## Erişim noktaları

Yükleme işlemi yalnızca konteyner gerektirir. Varsayılan olarak boş bir metin kutusu oluşturulur. `init(label, hint?)` tek seferde kayan etiketi ve odaklanma ipucunu ayarlar; giriş değeri, zorunluluk durumu ve devre dışı bırakma durumu doğrudan yerel giriş kutusu aracılığıyla kontrol edilir. Formu kaldırmadan önce `unmount()` çağrılmalıdır.

Şifre için [InputPassword](https://webc.site/zh/ui/InputPassword), doğrulama kodu için ise [InputCode](https://webc.site/zh/ui/InputCode) kullanılabilir. Hem şifre kutusu hem de mevcut bir hesaba bağlı doğrulama kodu kutusu `[input, init, unmount]` döndürür.

## Kullanım örneği

```js
const [in_email, initEmail, un_email] = Input(form, '', 'email'),
  [in_pass, initPass, un_pass] = InputPassword(form),
  [in_url, initUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    initEmail(email)
    initPass(pass, pass_hint(8))
    initUrl(verify_url)
  })
```

Statik HTML sayfalarında da saf CSS stillerini yeniden kullanmak için aşağıdaki yapı doğrudan yazılabilir:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Arayüz ve parametreler

- `Input(dom, val = '', type = 'text', cls = '')`: `dom` içine `<label class="Input">` yükler ve `[ipt, init, unmount]` döndürür.
- `ipt`: Orijinal `<input>` elemanıdır; `.value` doğrudan okunabilir veya yazılabilir, ayrıca `.disabled = true` ayarlanabilir
- `init(label, hint?)` metni mevcut konumda günceller, giriş içeriğini ve odağı korur. İpucu atlandığında eski ipucu temizlenir ancak CSS durum geçişleri için gereken boşluk korunur.
- `unmount()`: Elemanı kaldırır ve temizlik yapar

## Stil sınıfları ve durum açıklamaları

- `.Input`: Varsayılan olarak `52px` yüksekliğinde likit cam kayan etiketli giriş alanıdır; RTL mantıklı konumlandırma ve odaklanma parlaması desteği sunar
- `.Input.Sm`: `42px` yüksekliğinde ve `10px` köşe yuvarlatmalı kompakt versiyondur; araç çubukları ve form satır grupları için uygundur
- `.Input.Mono`: Giriş içeriğini `--font-mono` sabit genişlikli yazı tipine geçirir; etiket ise normal sans-serif yazı tipini korur
- `.Input.Err`: Hata doğrulama durumudur; kenarlık, odaklanma parlaması, imleç ve kayan etiket uyarı kırmızısına döner
- `input:disabled`: Devre dışı durumda yarı saydam gri arka plan ve devre dışı imleç otomatik olarak görüntülenir

## Birleşik giriş kutuları

- `.InputStack` form kontrollerini dikey olarak sıralayarak hata mesajlarının ilgili giriş kutusunun hemen altında görünmesini sağlar. Aralık `--input-gap` ile değiştirilebilir.
- `.InputRow` giriş kutusunun ülke kodu seçici, doğrulama kodu düğmesi gibi kontrollerle yan yana görüntülenmesini sağlar; giriş kutusu kalan genişliği kaplar.
- `Input/action.js` dosyasından `inputAction` varsayılan olarak içe aktarılır ve [Btn](https://webc.site/zh/ui/Btn) ile birlikte kullanılır. `inputAction(dom, icon, value?, type?, cls?)` `{ input, init, row, button, unmount }` döndürür. Düğmeye bir simge sınıfı iletin, ardından düğme için erişilebilirlik adı ve tıklama davranışı ayarlayın. Şifre gösterme/gizleme anahtarı ve tarih seçici bu yapıyı paylaşır.
- Birleşik satıra `.InputGroup` eklendiğinde hata mesajı tüm satırın altına yerleştirilir. Ülke kodu, doğrulama kodu düğmesi ve şifre gösterme/gizleme anahtarı kendi konumlarında kalır.

## Hata mesajları

Giriş yapılırken eski ipuçları gizlenir. Girilmiş içerik, odak kaybedildiğinde biçim açısından kontrol edilir; boş zorunlu alanlar ise gönderme sırasında veya `reportValidity()` çağrıldığında uyarılır. Birden fazla alanda aynı anda hata oluştuğunda odak ilk hatalı alana geri döner. İpuçları, mevcut `aria-describedby` özniteliği korunarak `aria-errormessage` aracılığıyla giriş kutusuna bağlanır.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Kullanıcı adı @ içeremez' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Kullanıcı adı')
inputRequired(name)
```

- `inputRequired(input)` zorunluluk durumunu ayarlar. Özel biçimlendirme olmayan normal metin kutularında yalnızca boşluklardan oluşan içerikler de engellenir. Şifrelerde kullanıcının girdiği boşluklar korunur.
- `inputValidity(input, message, show?)` yerel doğrulamayı anında günceller ve şu anda görüntülenen ipucunu döndürür. Giriş sırasında gösterimi geciktirmek için `false`, yanlış dosya seçimi gibi anında uyarı gerektiren durumlar için `true` iletin. Dil değiştirirken görüntüleme durumunu korumak için üçüncü parametreyi atlayın. Boş bir dize özel hatayı temizler ancak yerel zorunluluk ve biçim denetimleri etkinliğini korur.
- `Input` ipuçlarını otomatik olarak bağlar. Bağımsız yerel kontroller, yüklendikten sonra `const unbind = inputFeedback(input)` çağrılarak bağlanabilir; örneğin avatar dosya seçici gibi. Kaldırmadan önce `unbind()` çağrılmalıdır.
- Birden fazla alanın ortak sonucuyla belirlenen durumlar için `errorBox('EditError')` kullanılarak form düzeyinde bir uyarı düğümü oluşturulabilir. Form, hata durumunda bu düğüme metin yazar; yeni giriş veya yeniden deneme yapıldığında içeriği temizler. Ağ hataları ve kaydetme başarısızlıkları alanların yerel geçerlilik durumunu değiştirmez.
