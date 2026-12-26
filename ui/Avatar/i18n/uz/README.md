# Dumaloq avatar

`webc add Avatar` komandasini ishga tushiring. Akkauntlar roʻyxati yoki shaxsiy profilda avatar koʻrsatiladi, rasm markazdan kesib dumaloq shaklga keltiriladi.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` rasmni joylab olib tashlash funksiyasini qaytaradi. Rasm yonida laqab mavjud boʻlsa, muqobil matn koʻrsatilmaydi.
- Avatar manzili mavjud boʻlmasa, joylash shart emas. Rasm yuklanmagan taqdirda komponent oʻz-oʻzidan olib tashlanadi; bosh harf, muqobil rasm yoki buzilgan rasm koʻrsatilmaydi.
- Statik avatarni nomlangan eksport `avatarClass(dom, cls, alt?)` orqali ishlatish mumkin. `.Avatar.Sunset` uchun `background-image: url('./svg/sunset.svg')` belgilab, `avatarClass(host, 'Sunset', 'Mira')` ni chaqirish kifoya. Qaytariladigan qiymat ham olib tashlash funksiyasidir.
- Standart diametr 40 piksel. Konteynerda `--avatar-size` ni belgilab oʻlchamni oʻzgartirish mumkin. Sahifani tark etishda `unmount()` ni chaqiring.

[Auth](https://webc.site/zh/ui/Auth) akkauntlar roʻyxatidagi ixtiyoriy avatar manzillaridan foydalanadi. Avatar akkaunt qatorining oxirida joylashadi. Tizimdan chiqqan akkaunt avatari uchun kulrang filtr qoʻllanadi, boshqa akkauntlar avatari esa oʻz rangida saqlanadi.
