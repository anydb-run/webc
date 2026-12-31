# Modulli daxil olma və hesab qabığı

`Auth` daxil olma, qeydiyyat, şifrənin sıfırlanması pəncərələri və gömülü axın orqanizasiyasından məsuldur, özündə heç bir konkret kanal, üçüncü tərəf platforması və ya hesab siyahısı reallaşdırması ehtiva etmir. Vəziyyət idarəetməsi, yayım və protokol sabitləri təmiz skript modulunda [user](../user/) yerləşir, konkret qabiliyyətlər `use(...)` vasitəsilə lazımi olduqda qeydə alınır:

- [AuthAccount](../AuthAccount/): çoxlu hesab siyahısı, keçid, çıxış və silinmə
- [AuthMail](../AuthMail/): poçt şifrəsilə daxil olma, qeydiyyat və şifrənin sıfırlanması
- [AuthSms](../AuthSms/): Mobil növbəti şifrə ilə giriş, SMS təsdiq kodu ilə giriş, qeydiyyat və şifrənin sıfırlanması
- [AuthOauth](../AuthOauth/): Üçüncü tərəf hesabı ilə avtorizasiya vasitəsilə giriş

## Yükləmə və keçid

- Açıldıqda hesab məlumatları ilə yükləmə interfeysi paralel oxunur. Mövcud hesab anı varsa, birbaşa müvafiq mərhələyə keçilir.
- Mövcud mərhələnin nişan paneli, alt menyusu və giriş sahələri paralel şəkildə yüklənir və hamısı eyni [Load](../Load/) resursundan istifadə edir. Giriş üsulunu dəyişərkən artıq yüklənmiş nişan panelindən hələ də istifadə etmək mümkündür; mərhələdən çıxıldıqdan sonra gecikmiş nəticələr nəzərə alınmır.
- Üçüncü tərəf girişi aktivləşdirildikdə, icazə düyməsi ilə giriş forması paralel şəkildə yüklənir. Forma hazır olduqda dərhal məlumat daxil etmək mümkündür; icazə düyməsinin yüklənməsi uğursuz olarsa, onu ayrıca yenidən sınamaq olar. Yalnız üçüncü tərəf girişi mövcud olduqda yükləmə bildirişini həmin giriş göstərir.
- Telefon ölkə kodu, təsdiq kodu və müqavilə məzmunu tələb olunduğu zaman yüklənir. Artıq yüklənmiş giriş usulları arasında təkrar keçid zamanı keşdən birbaşa istifadə olunur.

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
