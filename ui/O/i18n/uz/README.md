# Ko'k halqa bo'limining kichik sarlavhasi

`#0071e3` ko'k ichi bo'sh halqa belgisi bilan yengil bo'lim sarlavhasi, o'ng tomonda qo'shimcha boshqaruv elementlari yuvalog'ini ulashni qo'llab-quvvatlaydi.

## Ishlatish misoli

```js
const [setTitle, unmount] = O(section_el, 'Komponent hujjati')
```

## Parametrlar va qaytariladigan qiymatlar

- `dom`：ulanadigan asosiy tugun
- `title`：sarlavha matni
- `rightRender(extra)`：ixtiyoriy o'ng yuvalakni renderlash funksiyasi, tozalash funksiyasini qaytarishi mumkin
- Qaytariladigan qiymat `[setTitle, unmount]`：sarlavhani yangilash funksiyasi va yechib olishda tozalash funksiyasi
