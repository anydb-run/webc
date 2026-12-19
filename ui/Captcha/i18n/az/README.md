# Işıq axını seçmə CAPTCHA-sı

Yuxarıdakı göstərişlərə uyğun ardıcıllıqla hərəkət edən bulud daxilində üç qrafik ardıcıl kliklənin. İşarələnmiş rəqəmi klikləməklə həmin və sonrakı kliklər ləğv edilir; yeniləmə düyməsini klikləməklə isə yeni tapmaca alınır.

`webc add Captcha` əmrini işə salaraq komponenti quraşdırın; geri çağırma vasitəsilə tapmaca və yoxlama nəticəsini təqdim edin. [hix](https://crates.io/crates/hix) backendindən istifadədə birbaşa `webc add Captcha.hix` əmrini işə salın; [CAPTCHA inteqrasiyası](https://webc.site/zh/ui/Captcha.hix) bölməsinə baxın.

## Standart inteqrasiya

[api](https://webc.site/zh/ui/api) vasitəsilə bütün sayt üçün sorğular ilkinləşdirildikdən sonra `Captcha.hix/default.js` tapmacanı avtomatik götürür, [Box](https://webc.site/zh/ui/Box) pəncərəsini açır və cavabla ilkin sorğunu yenidən göndərir. Səhifədə əlavə açılan pəncərə yaratmaq və ya göndərmə funksiyasını qeydiyyatdan keçirmək tələb olunmur.

## Müstəqil inteqrasiya

Tapmacanın götürülməsi və göndərilməsi mütləq əməliyyatlardır; hər yoxlama müstəqil şəkildə ilkinləşdirilir.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Tapmacanın götürülməsi və yoxlanmasının qaytarılan dəyərləri

Hər iki geri çağırma birbaşa massiv qaytara və ya eyni massivi asinkron şəkildə qaytara bilər. Sabitlər `./ui/Captcha/_.js` faylından idxal edilir.

- `load(signal)` bir tapmaca qaytarır: `[seed, round_li, width, height]`. `seed` göndərmə zamanı olduğu kimi geri qaytarılan tapmaca identifikatorudur; en və hündürlük ilkin şəklin pikselləri ilə müəyyən edilir.
- `round_li` daxilində hər mərhələ `[kind, hint_li, image]` şəklindədir. Seçmə tapmacasında `kind` dəyəri `KIND_ICON` (nömrə 1) olur. `hint_li` klikləmə ardıcıllığına uyğun SVG Blob-larını saxlayır; klikləmə sayı `hint_li.length`-ə bərabərdir. `image` animasiyalı WebP Blob-dur.
- `submit(seed, click_li, signal)` mərhələlər üzrə birləşdirilmiş ilkin şəklin koordinatlarını `[[x, y], ...]` şəklində qəbul edir. Uğur halında `[PASS]` qaytarılır. Səhv cavabda `[RETRY]` qaytarılsa, komponent `load` funksiyasını yenidən çağırır; `[RETRY, next]` qaytarılsa, birbaşa növbəti tapmaca göstərilir. `next` `load` funksiyasının qaytarılan formatı ilə eynidir.
- Sorğuda xəta baş verdikdə istisna atılır; hələ bağlanmış komponent 3 saniyəlik geri saydan sonra yeni tapmaca götürür. Hər iki geri çağırma `AbortSignal` qəbul edir və komponent söküldükdə cari sorğu dayandırılır.

## Bağlama və açılan pəncərə

- `mount(dom, onDone?, challenge?)` sökülmə funksiyasını qaytarır. Proses uğurla tamamlandıqda `onDone()` çağırılır.
- `open(signal?, challenge?, dom?)` əvvəlcədən bağlanmış açılan pəncərəni açır; uğur halında `true`, bağlanma və ya dayandırma halında isə `false` qaytarır. Mövcud tapmaca və müəyyən edilmiş pəncərə konteyneri ötürülə bilər.
- İnteqrasiya edilmiş istifadədə `const unmount = mount(dom, onDone)` yazın və səhifədən çıxarkən `unmount()` funksiyasını çağırın.
- Yalnız inteqrasiya edilmiş istifadə tələb olunursa, standart ixrac olan `Captcha(dom, load, submit, onDone?, challenge?)` funksiyasından da istifadə etmək olar; bu halda da tapmaca götürmə və göndərmə funksiyaları müvafiq mövqelərdə ötürülür.
- Əvvəlcədən deşifr edilmiş `challenge` ötürüldükdə ilk tapmaca götürmə mərhələsi atlanır.

## Lokal nümayiş

Nümayişdə saytın `/captcha/` kataloqundan statik fayllar yüklənir və Web Worker daxilində serverlə ortaq Rust kodu işlədilir. Üslub, zərrəciklərin çəkilməsi, animasiyalı WebP kodlaşdırılması və seçimlərin yoxlanılması brauzerdə tamamlanır; biznes interfeysinə inteqrasiya tələb olunmur.

İnteqrasiya edilmiş və açılan pəncərə versiyaları cari tapmacanı ayrıca saxlayır. Yeniləmə köhnə tapmacanı əvəz edir; səhv cavab və ya müddətin başa çatması isə yeni tapmaca yaradır. Açılan pəncərənin bağlanması və ya komponentin sökülməsi müvafiq Worker-ı dayandırır.

Nümayişi yeniləyərkən `captcha_verify` kataloqunda `./wasm.sh` və `bun tests/wasm.js` əmrlərini işə salın, sonra `npm/` kataloqundakı `captcha_verify.js` və `captcha_verify_bg.wasm` fayllarını saytın `public/captcha/` kataloquna kopyalayın.

Rəsmi inteqrasiyada tapmaca və yoxlama cavabı server tərəfində yaradılır; brauzer isə alınan animasiyanı birbaşa göstərir. Komponent yalnız tapmaca şəklinin sahəsinə əsasən ilkin şəklin koordinatlarını hesablayır; miqyas dəyişməsi və ya sətir keçidi zamanı köməkçi zolaq klikləmə mövqeyinə daxil edilmir.
