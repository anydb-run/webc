# Modulli daxil olma və hesab qabığı

`Auth` daxil olma, qeydiyyat, şifrənin sıfırlanması pəncərələri və gömülü axın orqanizasiyasından məsuldur, özündə heç bir konkret kanal, üçüncü tərəf platforması və ya hesab siyahısı reallaşdırması ehtiva etmir. Vəziyyət idarəetməsi, yayım və protokol sabitləri təmiz skript modulunda [user](../user/) yerləşir, konkret qabiliyyətlər `use(...)` vasitəsilə lazımi olduqda qeydə alınır:

- [AuthAccount](../AuthAccount/): çoxlu hesab siyahısı, keçid, çıxış və silinmə
- [AuthMail](../AuthMail/): poçt şifrəsilə daxil olma, qeydiyyat və şifrənin sıfırlanması
- [AuthSms](../AuthSms/): Mobil növbəti şifrə ilə giriş, SMS təsdiq kodu ilə giriş, qeydiyyat və şifrənin sıfırlanması
- [AuthOauth](../AuthOauth/): Üçüncü tərəf hesabı ilə avtorizasiya vasitəsilə giriş

Qeydiyyatdan keçilmədikdə və ya müvafiq addım aktivləşdirilmədikdə `InputPhone`, `DropBar`, `DropChoice`, `ManageList`, `Pop`, `Scroll`, `Avatar`, `TabLine`, `InputCode` və `BoxMd` yüklənmir; yükləmə prosesində vahid şəkildə [Load](../Load/) göstərilir.

## Əsas istifadə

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

- Yalnız bir giriş üsulu aktiv olduqda (məsələn, yalnız `AuthMail` qeydə alındıqda) yuxarı hissədə `TabLine` keçid paneli göstərilmir.
- Qeydiyyat və ya şifrənin sıfırlanması üçün yalnız bir mövcud kanal olduqda, kliklədikdən sonra birbaşa müvafiq formaya keçilir və kanal seçimi səhifəsi atlanır; iki və ya daha çox kanal olduqda dinamik seçim səhifəsi göstərilir; mövcud kanal olmadıqda giriş keçidi gizlədilir.
- `AuthAccount` qeydə alınmadıqda, açıldıqdan sonra birbaşa giriş formasına keçilir və hesablar siyahısına qayıtma düyməsi göstərilmir.
- Müstəqil izolyasiya olunmuş nüsxədə `authBind()` istifadə olunur və `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]` qaytarılır.

## Nümayiş və imkanların açılıb-bağlanması

Nümayiş səhifəsində «Hesabın idarə edilməsi», «E-poçt», «Mobil növbəti şifrə», «SMS» və «Üçüncü tərəf hesabı ilə giriş» olmaqla beş keçid mövcuddur. Bunlar qeydiyyatdan keçmiş plaginləri dəyişdirmək üçün `use(...)` funksiyasını real vaxt rejimində çağırır və naviqasiya panelindəki, qeydiyyat/sıfırlama kanal seçimi səhifəsindəki və hesablar siyahısındakı dəyişiklikləri yoxlamağa imkan verir.
