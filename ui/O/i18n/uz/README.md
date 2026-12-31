# Ko'k halqa bo'limining kichik sarlavhasi

`#0071e3` ko'k ichi bo'sh halqa belgisi bilan yengil bo'lim sarlavhasi, o'ng tomonda qo'shimcha boshqaruv elementlari yuvalog'ini ulashni qo'llab-quvvatlaydi.

## Интеграция нуқталари

Факат `O(dom, title)` ни ўтказиш кичик бўлим сарлавҳасини ҳосил қилишга кифоя. Ўнг томонда амал тугмаларини жойлаштириш зарур бўлса, `rightRender(extra)` ни тақдим этинг ва воқеаларни ажратиш функциясини қайтариш қиймати сифатида сарлавҳа компонентига тозалаш учун топширинг. `setTitle(text)` орқали сарлавҳани янгилаганда ўнг томондаги мазмун сақланиб қолади.

## Ishlatish misoli

```js
const [setTitle, unmount] = O(section_el, 'Komponent hujjati')
```

## Parametrlar va qaytariladigan qiymatlar

- `dom`：ulanadigan asosiy tugun
- `title`：sarlavha matni
- `rightRender(extra)`：ixtiyoriy o'ng yuvalakni renderlash funksiyasi, tozalash funksiyasini qaytarishi mumkin
- Qaytariladigan qiymat `[setTitle, unmount]`：sarlavhani yangilash funksiyasi va yechib olishda tozalash funksiyasi
