# Hesap ayarlarını isteğe göre birleştirin

Ayarlar sayfasını `init(load)` ile oluşturur ve alanları görüntüleme sırasına göre `push` ile ekler. Her örnek bağımsız yapılandırılır; eklenmeyen alanlar gösterilmez. Minimum yapılandırma yalnızca bir alan gerektirir.

```js
const settings = init(load).push(nameField(rename))
```

Ayarlar sayfası açıldığında önce `Load` gösterilir, veriler hazır olduğunda genel bakış görüntülenir. Menü ve silme onay kutusu yalnızca kişi listesi açıldığında yüklenir; yükleme sırasında `Load` gösterilir. Düzenleme sayfasına girildiğinde ilgili telefon numarası giriş, doğrulama kodu, şifre veya resim kırpma bileşenleri yüklenir. Bekleme sırasında geri dönülebilir; geciken sonuçlar mevcut sayfayı geçersiz kılmaz.

Demodaki "Mevcut avatar" anahtarı, yükleme ve kırpma olmak üzere iki giriş yolunu karşılaştırmak için kullanılır. Kapatıldıktan sonra tekrar açıldığında son kaydedilen avatar geri yüklenir. Bu anahtar yalnızca demoyu etkiler; entegrasyon sırasında görüntüleme durumu, verilerdeki avatar adresine göre belirlenir.

## Alanları birleştirme

`push(...field_li)` aynı bağlama işlevini döndürür ve zincirleme çağrıları destekler. Sayfa açıkken alan eklendiğinde mevcut girişler ve doğrulama kodu geri sayımı korunur.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth`, [Auth](https://webc.site/zh/ui/Auth) bileşeninin `init` işlevidir. Doğrudan `const unmount = settings(dom, uid, onSaved, onBack)` çağrısı da yapılabilir. `onBack` aktarıldığında ana sayfada geri düğmesi gösterilir. Kayıt başarılı olduğunda, harici hesap listesini yenilemek için isteğe bağlı `onSaved` işlevi çağrılır. Sayfadan ayrılırken `unmount()` çağrılır.

## Düzenleme yöntemleri

- Avatar olmadığında "Avatar" metni gösterilir; metne veya kalem simgesine tıklandığında doğrudan resim seçimi yapılır. Mevcut bir avatar olduğunda resme veya kalem simgesine tıklandığında [ImgCrop](https://webc.site/zh/ui/ImgCrop) sayfasına geçilir; burada yeniden kırpma veya resim değiştirme yapılabilir. Avatar yalnızca kaydedildikten sonra güncellenir.
- Kullanıcı adı [InlineEdit](https://webc.site/zh/ui/InlineEdit) ile yerinde düzenlenir. Enter ile kaydedilir, Esc ile iptal edilir.
- Şifre ve iletişim bilgileri ayrı sayfalarda düzenlenir. Geri dönüldüğünde gönderilmemiş içerikler atılır. Ayarlar ana sayfasında yalnızca ana e-posta ve ana telefon numarası gösterilir.

## Verileri okuma

`load(uid, signal)` `[kullanıcıadı, e-posta listesi, telefon numarası listesi, avatar adresi, şifre ayarlanmış mı]` döndürür. Her iletişim bilgisi `[değer, ana mı]` biçimindedir. Her iletişim türünde yalnızca bir ana öğe bulunur; boş liste `[]` ile, avatar yoksa boş dize ile temsil edilir. Şifre döndürülmez.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid`, ayarlar sayfasının açıldığı satırdaki kullanıcı kimliğidir ve mevcut hesaptan farklı olabilir. Sunucu bu ID'ye göre oturum durumunu ve işlem izinlerini kontrol etmelidir. Yükleme başarısız olursa yeniden denenebilir; ayarlar sayfasından ayrıldığında yükleme iptal edilir ve geciken sonuçlar göz ardı edilir.

## Verileri kaydetme

Geri çağırma işlevi doğrudan sonuç döndürebilir veya bir Promise döndürebilir. Yükleme ve doğrulama kodu gönderme işlemleri dışında, başarılı kayıtlar `1`, reddedilenler `0` döndürür; istek hataları doğrudan fırlatılır. Hata durumunda girişler korunur. Kayıt sırasında tekrarlı gönderim engellenir. Dönüş yapıldığında veya açılır pencere kapatıldığında, gönderilmiş işlemler yürütülmeye devam eder ve başarılı olmaları durumunda harici yenileme bildirimi yine gönderilir.

- `rename(uid, name)`, başındaki ve sonundaki boşluklar temizlenmiş kullanıcı adını kaydeder; bu, hesap listesindeki görüntüleme adına karşılık gelir.
- `upload(uid, file)`, kırpılmış 512 × 512 PNG dosyasını kabul eder. Başarılı olduğunda görüntülenebilir avatar adresini, başarısız olduğunda boş dize döndürür. Avatar görüntülenmesini özelleştirmek için `avatarField(upload, renderAvatar)` kullanılabilir; `renderAvatar(dom, url)` bir ayrıştırma işlevi döndürür. Avatar adresinin canvas tarafından okunabilir olması gerekir. Görüntülenen değer bir kaynak tanımlayıcısı ise, okunabilir resim adresi döndüren üçüncü parametre olarak `source(value, container)` da aktarılabilir.
- `avatarField(upload, renderAvatar, source, min_size)` işlevinin dördüncü parametresi, orijinal resimdeki minimum kırpma kenar uzunluğunu belirler. Varsayılan olarak 2 kat büyütmeyle 256 piksel korunur. Varsayılan görüntüleme kullanılırken `avatarField(upload, undefined, undefined, 320)` biçiminde yazılabilir. Resim çözümlenemezse veya boyut yetersizse kayıt yapılamaz.
- `changePassword(uid, current, next)` şifreyi değiştirir. Şifre ilk kez ayarlanırken `current` boş dizedir. Arayüz yeni şifreyi iki kez doğrular, sunucu ise mevcut ve yeni şifreyi kontrol eder.

## Birden fazla e-posta ve telefon numarası

İki iletişim türü de aynı işlem setini paylaşır. Kalem simgesine ilk tıklandığında doğrudan yeni bir kayıt eklenir. Mevcut kayıtlar olduğunda kalem simgesine tıklandığında yönetim listesine geçilir; alttaki artı düğmesiyle daha fazla kayıt eklenebilir. Her kayıt düzenlenebilir. Diğer öğelerin menüsünden ana öğe olarak ayarlanabilir veya silme onayı verilebilir. Ana öğeyi kaldırmak için önce başka bir öğe ana olarak ayarlanmalıdır.

- `send(uid, value, signal)`, yeni e-posta veya telefon numarasına doğrulama kodu gönderir ve yeniden gönderme bekleme süresini saniye cinsinden döndürür. Gönderim başarısız olursa istisna fırlatılır. Düzenleme iptal edildiğinde gönderim durdurulur. Telefon numaraları uluslararası alan kodu içerir, örneğin `+8613900000000`.
- `save(uid, previous, value, code)`, iletişim bilgisini doğrular, ekler veya değiştirir. Ekleme sırasında `previous` boş dizedir ve ilk kayıt otomatik olarak ana öğe olur. Değiştirme sırasında önceki ana öğe durumu korunur.
- `primary(uid, value)`, belirtilen değeri bu türün tek ana öğesi olarak ayarlar. Önceki ana öğe normal öğe olarak kalır.
- `remove(uid, value)`, ana olmayan öğeleri siler.

## Genişletme

`settings.push(customField)` ile özel bileşenler eklenebilir. `customField(dom, uid, profile, onSaved, open)` işlevi bağlama düğümünü, kullanıcı ID'sini, mevcut verileri, yenileme geri çağrma işlevini ve alt sayfa açma işlevini alır. Bileşenler [EditRow](https://webc.site/zh/ui/EditRow) ile birleştirilebilir; kayıt başarılı olduğunda `onSaved?.()` çağrılır ve kendi dinleyicilerini ve kaynaklarını serbest bırakmak için bir ayrıştırma işlevi döndürülür.

`open(view)` çağrılarak alt sayfalara geçilir. `view(body, setTitle, back)` içeriği `body` içine bağlar, `setTitle(text)` ile başlığı günceller ve bir ayrıştırma işlevi döndürür. Kayıt başarılı olduğunda veya iptal edildiğinde `back()` çağrılır. Çok katmanlı sayfalarda `open(view, previous)` ile önceki sayfanın nasıl yeniden oluşturulacağı belirtilebilir; belirtilmezse ayarlar ana sayfasına dönülür.
