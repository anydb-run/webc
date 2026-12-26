# Doğrulma kodunun daxil edilməsi və yenidən göndərmə üçün geri sayım

`webc add InputCode` əmrini işə salın. Bir komponent hesab və doğrulma kodu üçün iki giriş sahəsini yerləşdirir və eyni anda iki sətir mətni təyin edir.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('E-poçt', 'Doğrulma kodu', 'Zəhmət olmasa, e-poçtdakı doğrulma kodunu daxil edin')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` standart olaraq e-poçtdan istifadə edir; hesab məcburidir. Format səhv olduqda hesabın altında xəbərdarlıq göstərilir və göndərmə dayandırılır. SMS forması üçün `'tel'` ötürün, sonra `init('Telefon nömrəsi', 'Doğrulma kodu', 'Zəhmət olmasa, SMS-dəki doğrulma kodunu daxil edin')` çağırın.
- `init(account_label, code_label, hint?)` iki sətirin etiketlərini və doğrulma kodu xəbərdarlığını mövcud yerdə yeniləyir. Xəbərdarlıq ötürülmədikdə köhnə xəbərdarlıq silinir. Dil dəyişdirildikdə giriş dəyərləri, fokus və geri sayım saxlanılır.
- `sendCode(account, signal)` başında və sonunda boşluqlar təmizlənmiş e-poçt və ya telefon nömrəsi stringini və `AbortSignal` obyektini qəbul edir. Birbaşa gözləmə saniyələrini qaytara bilər və ya `Promise<number>` qaytara bilər. Nümunədə standart olaraq `60` qaytarılır, yəni yenidən göndərməyə yalnız 60 saniyədən sonra icazə verilir. Rəsmi tətbiqdə serverdən qaytarılan saniyə sayı əsas götürülməlidir.
- Yalnız müsbət ədədlər geri sayımı başladır. `0` qaytarılması göndərmənin baş vermədiyini bildirir; xəta yarandıqda düymə yenidən cəhd etməyi təklif edir. Göndərmə zamanı düymədə [Load](https://webc.site/zh/ui/Load) animasiyası göstərilir, uğurlu göndərmədən sonra isə «Göndərildi» mətni və [dairəvi geri sayım](https://webc.site/zh/ui/Countdown) nümayiş etdirilir. Siçan üzərində dayanarkən, toxunma ilə və ya klaviatura ilə fokuslanarkən yenidən göndərmə xəbərdarlığını görmək mümkündür. Göndərmə və geri sayım zamanı təkrar göndərməyə icazə verilmir. Komponent söküldükdə göndərmə sorğusu dayandırılır.
- Uğurlu göndərmədən sonra fokus doğrulma kodu giriş sahəsinə keçirilir. `code.value` string növündədir və başındakı sıfırları saxlayır. Hesab dəyişdirildikdə və ya göndərmə uğurlu olduqda köhnə doğrulma kodu və ona aid səhv xəbərdarlığı birlikdə təmizlənir. Əvvəlki hesaba qayıdıldıqda qalan vaxt bərpa olunur.
- `unmount()` iki sətri sükürür, sorğunu ləğv edir, doğrulma kodunu, zamanlayıcını və dinamikləri təmizləyir.

## Formada artıq hesab giriş sahəsi mövcuddursa

Nümunədə `initSender` bu komponentdən ixrac edilmiş `init` funksiyasıdır.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Doğrulma kodu', 'Zəhmət olmasa, e-poçtdakı doğrulma kodunu daxil edin')
```

`account` form tərəfindən idarə olunan mövcud nativ giriş sahəsidir. Eyni `mount` funksiyasından yenidən istifadə etməklə geri sayımı formalar arasında saxlamaq mümkündür. Telefonla giriş, qeydiyyat və şifrənin sıfırlanması üçün ayrıca göndəricilər yaradılır, hər biri müstəqil şəkildə sayım aparır.

[InputPhone](https://webc.site/zh/ui/InputPhone) ilə birlikdə istifadə edərkən `mount(form, phone.input, phone.number)` funksiyasından istifadə edin. Seçmə üçüncü parametr hesab stringini oxuyan funksiyadır; göndərmə, hesabın dəyişməsinin yoxlanılması və geri sayım zamanı həmin funksiyanın qaytardığı tam nömrədən istifadə olunur.
