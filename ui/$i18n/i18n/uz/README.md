# Lug‘atni zarur bo‘lganda yuklang, tilni almashtirganda komponentni joyida yangilang

Komponent matnlarga `$i18n` orqali obuna bo‘ladi. Bir nechta komponent joriy tilni birgalikda ishlatadi, bir xil manbadan kelgan yorliqlar esa `BroadcastChannel` orqali sinxronlanadi. Til tanlash tugmasi kerak bo‘lsa, uni [I18n](../../../I18n/i18n/zh/README.md) bilan birga ishlating.

## Tilni almashtirish

WebC saytlari va mustaqil oldindan ko‘rish rejimi avtomatik ravishda boshlanadi. Ilovani o‘zingiz yig‘ayotganingizda, komponentlarni ulashdan oldin tillar ro‘yxati va manba tilini sozlang. Uchinchi parametr ko‘rsatilmaganda, `init` boshlang‘ich tilni avtomatik aniqlaydi.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Ilova yopilganda avval o‘z obunangizni bekor qilish uchun `un()` ni, keyin esa yorliqlararo kanalni yopish, keshni tozalash va lug‘at bog‘lanishini to‘xtatish uchun `unLang()` ni chaqiring. Qayta boshlanganda eski tozalash funksiyasi yangi instansni yopmaydi.
- `init(lang_li, source, initial?)`: mavjud tillar ro‘yxati va manba tilini sozlaydi; `initial` ko‘rsatilmaganda avtomatik aniqlaydi va tozalash funksiyasini qaytaradi. Parametrsiz chaqirish kuzatuvni to‘xtatadi, kanalni yopadi va keshni tozalaydi.
- `LANG` va `LANG_LI` mos ravishda joriy til va mavjud tillar ro‘yxatini bildiradi.
- `langDetect(lang_li, source, candidate?)` belgilangan tilni, mahalliy saqlashni va brauzer afzalliklarini ketma-ket tekshiradi, so‘ng manba tiliga yoki ro‘yxatdagi birinchi tilinga qaytadi.
- `onLang(fn)` mavjud til bo‘lsa, darhol bir marta chaqiriladi. Yechib olishda qaytarilgan `un()` ni chaqiring.
- `setLang(code)` joriy tilni yangilaydi va obunachilarga xabar beradi. Xuddi shu til qayta sozlanganda yangilash amalga oshirilmaydi.

## Komponent matnlari

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` WebC kompilyatori tomonidan qayta ishlanishi kerak. Qaytish funksiyasining parametrlari komponentning manba tilidagi `_.nt` kalitlariga mos keladi. Yechib olishda `un()` ni chaqiring. Ish vaqtida til almashtirilishidan oldin yoki yechib olingandan keyin qaytgan eski so‘rovlarni e'tiborsiz qoldiring. Joriy so‘rov muvaffaqiyatsiz bo‘lsa, ko‘rsatilgan matn saqlanib qoladi, xato konsolga chiqariladi va muvaffaqiyatsiz kesh tozalanadi. Keyingi safar bu til yuklanganda so‘rovni qayta yuborish mumkin. To‘g‘ridan-to‘g‘ri o‘rnatilgan yoki CDN orqali import qilingan komponentlar allaqachon kompilyatsiya qilingan.

## Yuklash usullari

- Butun sayt uchun `setPacks(prefix, hash_li)` dan foydalaning; `hash_li` tartibi tillar ro‘yxatiga mos keladi. `setProdLoad(load)` maxsus yuklovchini ro‘yxatga oladi; `load(code)` Promise qaytaradi va u komponent raqamlari bo‘yicha tartiblangan ikki o‘lchamli massiv sifatida yechiladi, har bir komponentning kirishlari esa kompilyatsiya tartibida joylashadi. Qayta ro‘yxatga olish butun saytning tillar paketi keshini tozalaydi.
- `langWait(code)` butun saytning til paketini oldindan yuklaydi. U til moslashuv natijasiga ko‘ra keshni o‘qiydi, yuklash muvaffaqiyatsiz bo‘lsa xato tashlaydi. Ishlab chiqish rejimida `$i18n/dev.js` dan `devWait(comp_key, code)` ni import qilib, bitta komponentning lug‘atini oldindan yuklang.
- `i18nReg(comp_id, apply)` butun sayt lug‘atiga obuna bo‘ladi; `i18nComp(meta_url, source, lang_li, base_rel, apply)` mustaqil komponent lug‘atiga obuna bo‘ladi; `i18nDemo(source, lang_li, prefix, hash_li, apply)` onlayn namoyish lug‘atiga obuna bo‘ladi. Uchala ham tozalash funksiyasini qaytaradi; `apply` komponentga tegishli kirishlar massivini yoki obyektini qabul qiladi.
- `@webc.site/ui/$i18n/dev.js` shuningdek `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` va `devWatch(path, refresh = i18nDevDrop)` funksiyalarini eksport qiladi. `devWatch` to‘xtatish funksiyasini qaytaradi va sahifa yashirilganda voqealar oqimini avtomatik ravishda yopadi. Komponentlarning manba kodi yagona tarzda `$i18n` dan foydalanadi; ishlab chiqish kompilyatori avtomatik ravishda ishlab chiqish kirish nuqtasini tanlaydi, yuklab olingan va CDN versiyalari esa issiq yangilash mantiqini o‘z ichiga olmaydi.
