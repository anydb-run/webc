# hix soʻrovlarga CAPTCHA ni ulash

[hix](https://crates.io/crates/hix) Rust orqasi [hix_captcha](https://crates.io/crates/hix_captcha) yordamida CAPTCHA soʻrovlarini qayta ishlaydi va [captcha_verify](https://crates.io/crates/captcha_verify) orqali topshiriq yaratadi hamda tekshiradi. Old qism `webc add Captcha.hix` ni ishga tushirganda CAPTCHA komponenti va tarmoq bogʻliqliklari birga oʻrnatiladi.

## Mahalliy namoyish

Hix repositorysinin `demo` papkasida `./build.sh` ni ishga tushiring, soʻngra `PORT=18762 ./target/debug/hix_demo` ni ishga tushiring. Ushbu sahifadagi interaktiv namoyish `POST /captcha` orqali haqiqiy topshiriqni olib keladi va topshiriq rasm oʻlchami hamda WebP hajmini koʻrsatadi. Barcha nuqtalar belgilangandan soʻng `todo.verify` chaqiriladi va Rust tomonidan tekshiriladi. Xato javob berilsa yangi topshiriq keladi, vazifa maʼlumotlari oʻzgarmaydi.

Faqat brauzerda sinab koʻrish uchun [Captcha](https://webc.site/zh/ui/Captcha) offlayn namoyishini oching.

## Butun sayt uchun standart sozlamalar

`webc add api` ni ishga tushiring va soʻng [init(url)](https://webc.site/zh/ui/api) ni chaqiring. `ui/Captcha.hix/default.js` CAPTCHA oynasini allaqachon bogʻlab qoʻygan. U faqat topshiriq olish funksiyasini sozlaydi; javob adapter orqali asl RPC ga qaytariladi.

Tekshiruv talab qiladigan soʻrovlar navbatga tashlanadi. Navbat joriy soʻrovga kelgandagina oyna ochiladi va CAPTCHA komponenti yuklanadi; bu davrda `Load` koʻrsatiladi. Soʻrov bekor qilingan yoki saytdan chiqilgandan soʻng beqaror boʻlgan CAPTCHA joylanmaydi.

## CAPTCHA ni alohida yoqish

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Maxsus topshiriq olish

`ui/Captcha.hix/default.js` ni tahrirlang. `init(fetchChallenge)` topshiriq olish funksiyasini roʻyxatga oladi va bekor qilish funksiyasini qaytaradi. Standart `load(signal)` `AbortSignal` qabul qiladi va `Promise<Uint8Array>` qaytaradi.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Yorugʻlik oqimi bilan nuqta tanlash

Standart holatda har bir topshiriq uchun bitta davr boʻladi. Komponent serverdan qaytgan animatsiyali WebP ni toʻgʻridan-toʻgʻri brauzerga koʻrsatishga topshiradi va uchta koʻrsatma ikonkani ketma-ket namoyish etadi. Foydalanuvchi barcha nuqtalarni belgilagach adapter topshiriq identifikatori va asl rasm koordinatalarini javob sifatida kodlaydi va joriy chaqiruvni qayta urinadi. Topshiriq almashganda oldingi animatsiya va koʻrsatma rasmning vaqtinchalik manzillari chiqariladi.

## Topshiriq olish va yuborish natijalari

- `POST /captcha` javob tasi hix ikkilik topshiriqdir. Adapter uni `[seed, round_li, width, height]` ga koddan chiqarib [Captcha](https://webc.site/zh/ui/Captcha) ga topshiradi. Soʻrov muvaffaqiyatsiz boʻlsa xato tashlanadi.
- `send(answer)` kodlangan javob bilan asl RPC ni qayta urinadi. Qaytadan CAPTCHA uchrasa topshiriq bitlarini qaytaradi; boʻsh bit massiv esa yangi topshiriq olish zarurini bildiradi. `true` qaytsa CAPTCHA jarayoni tugagani maʼnoga keladi, asl RPC biznes natijasi yoki xatosi hali ham asl chaqiruvchi tomonidan qabul qilinadi.
- Oddiy yoki oqimli soʻrovning birinchi kadrida `STATE_CAPTCHA` qabul qilinsa oyna avtomatik ochiladi. Topshiriq mavjud boʻlsa toʻgʻridan-toʻgʻri koʻrsatiladi; topshiriq yoʻq yoki yangilash bosilganda `POST https://api.example.com/v1/captcha` soʻraladi.
- Mijoz asl chaqiruvni alohida qayta urinadi va javobni soʻrov tasi `extra_li` maydoniga yozadi, turi `EXTRA_CAPTCHA_ANSWER`. Javob toʻgʻridan-toʻgʻri ikkilik koʻrinishda beriladi, boshqa kengaytmalar oʻzgarmaydi. Xato javobdan soʻng xuddi shu oyna ichida topshiriq almashtiriladi. Avval tekshiruvdan oʻtish va soʻng biznes soʻrovini yuborish uchun `reqCap` yoki `streamCap` ni chaqiring.
- Bir nechta soʻrovlar navbat bilan oyna ochadi, har biri oʻz javobini yuboradi. Oyna yopilsa mos soʻrov `AbortError` bilan tugaydi. Sayt almashtirilishidan oldin `unset()` ni chaqiring: oyna yopiladi, navbat bekor qilinadi va sozlamalar roʻyxatdan olinadi.
