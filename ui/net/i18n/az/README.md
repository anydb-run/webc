# Sayt sorğularının konfiqurasiyası

Yalnız HTTP sorğuları göndərsəniz, `webc add net` əmrini işə salın və saytı `init(url)` ilə konfiqurasiya edin.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` yalnız tam HTTP və ya HTTPS URL simvol sırasını qəbul edir. Hər bir sorğuda yalnız tək `/` ilə başlayan yol ötürülməlidir, məsələn, `apiUrl('/user')`. URL konfiqurasiya edilməmişsə, çağırış zamanı xəta yaranır.
- `setFetch(fn)` xüsusi ötürmə funksiyasını `(url, init) => Promise<Response>` daxil edir. `langFetch` göndərməzdən əvvəl dil başlığını əlavə edir.
- `setOnError(fn)` funksiyasının geri çağırma funksiyası HTTP sorğu ünvanını və vəziyyət kodunu və ya xəta obyektini qəbul edir. Qaytarılacaq dəyər tələb olunmur. Sorğunun könüllü dayandırılması xəta geri çağırma funksiyasını işə salmır.

## HTTP interfeysinin qaytardığı dəyərlər

`apiUrl(path)` birləşdirilmiş tam URL simvol sırasını qaytarır. Aşağıdakı sorğu funksiyalarının hamısı `(path, init?)` qəbul edir və standart olaraq etibarlılıq məlumatlarını və cari dil başlığını daşıyır. Nəticəni oxumaq üçün `await` istifadə edin.

- `fReq` ilkin `Response` obyektini qaytarır; onun cavab başlıqlarını və ya axınını oxumaq mümkündür.
- `fTxt` əsas mətn simvol sırasını qaytarır; mətn boşdursa, boş simvol sırası qaytarılır.
- `fJson` parslanmış JSON dəyərini qaytarır; mətn boşdursa, `undefined` qaytarılır, format səhv olduqda isə pars etmə xətası yaradılır.
- `fBin` `Uint8Array` qaytarır və doğrulama kodu kimi ikili məlumatları oxumaq üçün uyğundur.
- `fRaw` `[status, bytes]` qaytarır; burada `status` ədədi vəziyyət kodu, `bytes` isə `Uint8Array` obyektidir. Bu funksiya vahid HTTP vəziyyət yoxlamasını və xəta geri çağırma funksiyasını keçir; şəbəkə xətası birbaşa yaradılır.

İlk dörd funksiya eyni `fReq` xəta emalından istifadə edir. Şəbəkə sorğusu uğursuz olduqda ilkin xəta yaradılır. HTTP vəziyyəti 2xx, 0, 301 və ya 304 olduqda cavab qaytarılır; digər vəziyyətlərdə xəta geri çağırma funksiyası işə salınır və ilkin `Response` obyektı yaradılır.
