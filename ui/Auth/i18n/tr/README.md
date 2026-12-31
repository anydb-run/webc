# Çıkarılabilir Giriş ve Hesap Kabuğu

`Auth` giriş, kayıt, şifre sıfırlama pencereleri ve gömülü akış orkestrasyonundan sorumludur; kendisi herhangi bir özel kanal, üçüncü parti platform veya hesap listesi uygulaması içermez. Durum yönetimi, yayın ve protokol sabitleri saf betik modülü [user](../user/)'de yer alır; belirli özellikler `use(...)` ile ihtiyaç duyulduğunda kaydedilir:

- [AuthAccount](../AuthAccount/): Çoklu hesap listesi, geçiş, çıkış ve kaldırma
- [AuthMail](../AuthMail/): E-posta şifresiyle giriş, kayıt ve şifre sıfırlama
- [AuthSms](../AuthSms/): Cep telefonu şifresiyle giriş, SMS doğrulama kodu ile giriş, kayıt ve şifre sıfırlama
- [AuthOauth](../AuthOauth/): Üçüncü parti hesap yetkilendirmeli giriş

## Yükleme ve Geçiş

- Açılışta hesap ve yükleme arayüzü paralel okunur. Hesap anlık görüntüsü mevcutsa doğrudan ilgili adıma geçilir.
- İlgili adımın sekme çubuğu, alt menüsü ve giriş kutusu paralel yüklenir; bir tane [Load](../Load/) paylaşılır. Giriş yöntemi değiştirildiğinde, yüklenmiş sekme çubuğu hâlâ kullanılabilir; adımdan ayrıldıktan sonra geciken sonuçlar yoksayılır.
- Üçüncü taraf girişi etkinleştirildiğinde yetkilendirme düğmesi ve giriş formu paralel yüklenir. Form kullanılabilir olduğu anda giriş yapılabilir; yetkilendirme düğmesinin yüklenmesi başarısız olursa ayrı olarak yeniden denenebilir. Yalnızca üçüncü taraf giriş kullanılabilirse yükleme bildirimini o gösterir.
- Telefon alan kodu, doğrulama kodu ve sözleşme içeriği talep üzerine yüklenir. Zaten yüklenmiş bir giriş yöntemi tekrar seçildiğinde önbellek doğrudan yeniden kullanılır.

## Temel Kullanım

```js
import { init, onAuth, use } from './ui/user/_.js'
import { authOpen } from './ui/Auth/_.js'
import authAccount from './ui/AuthAccount/_.js'
import authMail from './ui/AuthMail/_.js'

init(accountLi, switchAccount, signout, signoutAll, forget, settings, agreementUrl)
use(
  authAccount(),
  authMail(loginEmail, sendEmail, resetEmail, signupEmail)
)
const off = onAuth((uid, rows) => {
  console.log(uid, rows)
})
```

- Yalnızca tek bir giriş yöntemi etkinleştirildiğinde (örneğin yalnızca `AuthMail` kaydedildiğinde), üstte `TabLine` değiştirme çubuğu gösterilmez.
- Kayıt veya şifre sıfırlama için yalnızca bir kullanılabilir kanal varsa, tıklamadan sonra doğrudan ilgili formuna geçilir ve kanal seçim sayfası atlanır; iki veya daha fazla kanal varsa dinamik seçim sayfası gösterilir; kullanılabilir kanal yoksa giriş gizlenir.
- `AuthAccount` kaydedilmemişse, açıldığında doğrudan giriş formuna geçilir ve hesap listesine dönme düğmesi gösterilmez.
- Bağımsız yalıtılmış örnekler `authBind()` kullanır; `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]` döndürür.

## Demo ve Özellik Anahtarları

Demo sayfası "Hesap Yönetimi", "E-posta", "Cep Şifresi", "SMS" ve "Üçüncü Parti Girişi" adında beş anahtar sunar; kayıtlı eklentileri değiştirmek için `use(...)` gerçek zamanlı olarak çağrılır, böylece gezinti çubuğu, kayıt/şifre sıfırlama kanal seçim sayfası ve hesap listesinin değişimleri doğrulanabilir.
