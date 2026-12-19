# hix sorğuları üçün doğrulama kodu inteqrasiyası

[hix](https://crates.io/crates/hix) proqramının Rust arxa tərəfi doğrulama kodu sorğularını emal etmək üçün [hix_captcha](https://crates.io/crates/hix_captcha) modulu, sual hazırlamaq və yoxlamaq üçün isə [captcha_verify](https://crates.io/crates/captcha_verify) modulu istifadə edir. Qabaq tərəf `webc add Captcha.hix` əmrini icra etdikdə doğrulama kodu komponenti və şəbəkə asılılıqları eyni vaxtda quraşdırılır.

## Yerli nümayiş

Hix repozitoriyasının `demo` qovluğunda `./build.sh` əmrini icra edin, sonra `PORT=18762 ./target/debug/hix_demo` əmrini işə salın. Bu səhifədəki interaktiv nümayiş real sualı `POST /captcha` vasitəsilə əldə edir, sual şəklinin ölçüsünü və WebP faylının həcmini göstərir. Bütün nöqtələr seçildikdən sonra `todo.verify` çağırılır və Rust tərəfindən yoxlama aparılır. Səhv cavab verildikdə yeni sual alınır, gözləmə siyahısındakı məlumatlar isə dəyişməz qalır.

Yalnız brauzerdə sınamaq istəyirsinizsə, [Captcha](https://webc.site/zh/ui/Captcha) modulunun oflayn nümayişini açın.

## Bütün sayt üçün standart konfiqurasiya

`webc add api` əmrini icra etdikdən sonra [init(url)](https://webc.site/zh/ui/api) funksiyasını çağırın. `ui/Captcha.hix/default.js` faylı doğrulama kodu pəncərəsinə artıq bağlanıb. O yalnız sual almaq funksiyasını konfiqurasiya edir; cavab adapter tərəfindən ilkin RPC-yə qaytarılır.

Doğrulama tələb edən sorğular növbəyə düzülür. Pəncərə yalnız cari sorğunun növbəsi çatanda açılır və doğrulama kodu komponenti yüklənir; bu müddətdə `Load` göstərilir. Sorğu ləğv edildikdə və ya saytdan çıxış edildikdə etibarsızlaşmış doğrulama kodu komponenti bağlanmır.

## Doğrulama kodunu ayrıca aktivləşdirmə

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Sual almağın fərdiləşdirilməsi

`ui/Captcha.hix/default.js` faylını redaktə edin. `init(fetchChallenge)` sual almaq funksiyasını qeydiyyatdan keçirir və ləğv funksiyasını qaytarır. Standart `load(signal)` funksiyası `AbortSignal` qəbul edir və `Promise<Uint8Array>` qaytarır.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## İşıq axını ilə nöqtə seçimi

Standart olaraq hər sual üçün bir tur nəzərdə tutulur. Komponent serverdən qaytarılan animasiyalı WebP faylını birbaşa brauzerə ötürərək üç göstəriş ikonunu ardıcıl şəkildə nümayiş etdirir. İstifadəçi bütün nöqtələri seçdikdən sonra adapter sualın identifikatorunu və ilkin şəkildəki koordinatları cavab kimi kodlayır və cari çağırışı təkrarlayır. Sual dəyişdirildikdə əvvəlki animasiya və göstəriş şəklinin müvəqqəti ünvanları sərbəst buraxılır.

## Sual alma və göndərmə nəticələri

- `POST /captcha` sorğusunun cavab gövdəsi hix formatında ikili sual məlumatıdır. Adapter onu `[seed, round_li, width, height]` formatına çevirərək [Captcha](https://webc.site/zh/ui/Captcha) moduluna ötürür. Sorğu uğursuz olduqda xəta yaradılır.
- `send(answer)` kodlanmış cavabdan istifadə edərək ilkin RPC-ni təkrar çağırır. Doğrulama kodu yenidən qarşılaşdıqda sualın ikili məlumatı qaytarılır; boş ikili massiv isə sualın yenidən alınmalı olduğunu bildirir. `true` qaytarılması doğrulama prosedurunun başa çatdığını göstərir; ilkin RPC-nin biznes nəticəsi və ya xətası yenə də ilkin çağırışçı tərəfindən qəbul edilir.
- Adi və ya axın şəklindəki sorğuların ilk çərçivəsi `STATE_CAPTCHA` aldıqda pəncərə avtomatik açılır. Mövcud sual birbaşa nümayiş etdirilir; yalnız sual olmadıqda və ya yeniləmə düyməsinə basıldıqda `POST https://api.example.com/v1/captcha` sorğusu göndərilir.
- Müştəri ilkin çağırışı ayrıca təkrarlayaraq cavabı sorğu gövdəsindəki `extra_li` sahəsinə `EXTRA_CAPTCHA_ANSWER` növü ilə yazır. Cavab birbaşa ikili formatda istifadə olunur, digər genişləndirmələr isə dəyişməz qalır. Səhv cavab verildikdə eyni pəncərədə yeni sual göstərilir. Əvvəlcə doğrulama aparılıb, sonra biznes sorğusunun göndərilməsi tələb olunduqda `reqCap` və ya `streamCap` funksiyası çağırılır.
- Çoxsaylı sorğular üçün pəncərələr ardıcıl açılır və hər biri öz cavabını göndərir. Pəncərə bağlandıqda müvafiq sorğu `AbortError` xətası ilə başa çatır. Sayt dəyişməzdən əvvəl `unset()` funksiyasını çağıraraq pəncərəni bağlayın, növbəni ləğv edin və konfiqurasiyanı silin.
